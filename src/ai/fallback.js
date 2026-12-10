// Offline "AI" response engine.
// Matches the user message to a topic in the Morocco knowledge base,
// then replies in the detected language. Works with no API key.

import { TOPICS, FALLBACK } from '../data/morocco.js';
import { detectLanguage } from './language.js';

// Normalize text: lowercase, strip Latin diacritics, keep unicode letters/numbers + spaces.
// We keep non-Latin scripts (Arabic, etc.) so multilingual matching works.
function normalize(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // remove combining diacritics (Latin)
    .replace(/[^\p{L}\p{N}\s]/gu, ' ') // keep letters/numbers of any script, drop punctuation
    .replace(/\s+/g, ' ')
    .trim();
}

// Score a topic against the normalized message.
function scoreTopic(topic, normMsg, lang) {
  let score = 0;
  const langsToTry = [lang, 'en'].filter(Boolean); // prefer user lang, then English keywords
  for (const l of langsToTry) {
    const kws = topic.keywords[l];
    if (!kws) continue;
    for (const kw of kws) {
      const nKw = normalize(kw);
      if (!nKw) continue;
      if (normMsg === nKw) score += 5;            // exact phrase
      else if (normMsg.includes(nKw)) score += 2; // substring
      // word-boundary match
      else if (new RegExp(`\\b${nKw}\\b`).test(normMsg)) score += 1;
    }
  }
  return score;
}

export function fallbackReply(message, lang) {
  const detected = lang || detectLanguage(message);
  const norm = normalize(message);

  let best = null;
  let bestScore = 0;
  for (const topic of TOPICS) {
    const s = scoreTopic(topic, norm, detected);
    if (s > bestScore) {
      bestScore = s;
      best = topic;
    }
  }

  // If the user explicitly greets, respond with a friendly welcome.
  if (bestScore === 0 && /^(hi|hello|hey|bonjour|salut|hola|hallo|مرحبا|سلام|السلام|أهلا|ahlan|salam)/i.test(String(message).trim())) {
    return {
      reply: FALLBACK[detected] ?? FALLBACK.en,
      lang: detected,
      topic: 'greeting',
      usedLLM: false
    };
  }

  if (best && bestScore > 0) {
    const body = best.body[detected] ?? best.body.en;
    return {
      reply: body,
      lang: detected,
      topic: best.id,
      usedLLM: false
    };
  }

  return {
    reply: FALLBACK[detected] ?? FALLBACK.en,
    lang: detected,
    topic: 'fallback',
    usedLLM: false
  };
}
