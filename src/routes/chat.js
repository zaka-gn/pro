import express from 'express';
import { answer } from '../ai/provider.js';
import { SUGGESTIONS } from '../data/morocco.js';
import { SUPPORTED } from '../ai/language.js';
import config from '../config.js';

const router = express.Router();

// GET /api/suggestions?lang=en
router.get('/suggestions', (req, res) => {
  const lang = SUPPORTED.includes(req.query.lang) ? req.query.lang : 'en';
  res.json({ lang, suggestions: SUGGESTIONS[lang] ?? SUGGESTIONS.en });
});

// POST /api/chat  { message, lang?, history? }
router.post('/chat', async (req, res) => {
  try {
    const message = String(req.body?.message || '').trim();
    if (!message) return res.status(400).json({ error: 'Empty message.' });
    const lang = SUPPORTED.includes(req.body?.lang) ? req.body.lang : null;
    const history = Array.isArray(req.body?.history) ? req.body.history : [];
    const result = await answer(message, lang, history);
    res.json({ ...result, usingLLM: config.useLLM && result.usedLLM });
  } catch (err) {
    console.error('[chat] error:', err);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

export default router;
