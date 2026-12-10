// Chooses between the LLM and the offline fallback engine.
// If a key is configured, try the LLM; if it fails, use the offline engine.

import config from '../config.js';
import { llmReply } from './openai.js';
import { fallbackReply } from './fallback.js';
import { detectLanguage } from './language.js';

export async function answer(message, lang, history = []) {
  const detected = lang || detectLanguage(message);

  if (config.useLLM) {
    const llm = await llmReply(message, detected, history);
    if (llm) return llm;
  }
  return fallbackReply(message, detected);
}
