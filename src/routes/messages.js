import express from 'express';
import { getCollection, insert, findById } from '../store.js';
import { currentUser, requireRole, uid } from '../util.js';

const router = express.Router();

// GET /api/messages?with=USER_ID  or ?booking_id=
router.get('/', (req, res) => {
  const user = currentUser(req);
  if (!user) return res.status(401).json({ error: 'Not authenticated' });
  let items = getCollection('messages').filter(
    (m) => m.sender_id === user.id || m.receiver_id === user.id
  );
  if (req.query.with) items = items.filter((m) => m.sender_id === req.query.with || m.receiver_id === req.query.with);
  if (req.query.booking_id) items = items.filter((m) => m.booking_id === req.query.booking_id);
  items.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  res.json({ items });
});

// POST /api/messages  { receiver_id, booking_id?, content }
router.post('/', (req, res) => {
  const user = currentUser(req);
  if (!user) return res.status(401).json({ error: 'Not authenticated' });
  const { receiver_id, booking_id, content } = req.body || {};
  if (!receiver_id || !content) return res.status(400).json({ error: 'receiver_id and content required' });
  const msg = {
    id: uid('m'),
    sender_id: user.id,
    receiver_id,
    booking_id: booking_id || null,
    content,
    created_at: new Date().toISOString()
  };
  insert('messages', msg);
  res.status(201).json({ message: msg });
});

export default router;
