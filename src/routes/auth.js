import express from 'express';
import { getCollection, findById } from '../store.js';

const router = express.Router();

// POST /api/auth/login  { email } -> returns the matching user (demo auth)
router.post('/login', (req, res) => {
  const { email } = req.body || {};
  if (!email) return res.status(400).json({ error: 'Email required' });
  const user = getCollection('users').find((u) => u.email === email);
  if (!user) return res.status(404).json({ error: 'No account for this email. Try a demo account.' });
  res.json({ user });
});

// GET /api/me  (current user by x-user-id header)
router.get('/me', (req, res) => {
  const id = req.header('x-user-id');
  if (!id) return res.status(401).json({ error: 'Not authenticated' });
  const user = findById('users', id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

export default router;
