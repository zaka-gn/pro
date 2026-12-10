// Calls an OpenAI-compatible Chat Completions API.
// Used only when an API key is configured. Falls back to the offline engine on error.

import config from '../config.js';
import { detectLanguage } from './language.js';
import { TOPICS, FALLBACK } from '../data/morocco.js';

function buildSystemPrompt(lang) {
  const kb = TOPICS.map((t) => {
    const body = t.body[lang] ?? t.body.en;
    return `- ${t.title[lang] ?? t.title.en}: ${body}`;
  }).join('\n');

  const langName = { en: 'English', fr: 'French', es: 'Spanish', ar: 'Arabic', de: 'German' }[lang] || 'English';

  return `You are "Marhaba", a friendly, knowledgeable AI travel assistant for tourists visiting Morocco.
Answer ONLY in ${langName}. Be concise (2-4 sentences), practical, and welcoming.
Use the knowledge below when relevant, but you may add general travel help too.
Never invent prices or visa rules you are unsure about; advise checking official sources.
If asked something unrelated to Morocco travel, gently steer back to helping with their Morocco trip.

MOROCCO KNOWLEDGE:
${kb}`;
}

export async function llmReply(message, lang, history = []) {
  const detected = lang || detectLanguage(message);
  const url = `${config.llm.baseUrl.replace(/\/$/, '')}/chat/completions`;

  // Build minimal conversation context.
  const messages = [{ role: 'system', content: buildSystemPrompt(detected) }];
  for (const m of history.slice(-6)) {
    messages.push({ role: m.role === 'user' ? 'user' : 'assistant', content: m.content });
  }
  messages.push({ role: 'user', content: message });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.llm.apiKey}`
      },
      body: JSON.stringify({
        model: config.llm.model,
        messages,
        temperature: 0.7,
        max_tokens: 400
      }),
      signal: controller.signal
    });

    if (!res.ok) {
      throw new Error(`LLM API error ${res.status}: ${await res.text().catch(() => '')}`);
    }
    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error('Empty LLM response');
    return { reply, lang: detected, usedLLM: true };
  } catch (err) {
    // Fall back to the offline engine so the app always answers.
    console.warn('[llm] falling back to offline engine:', err.message);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
