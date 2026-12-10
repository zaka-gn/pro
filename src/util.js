import { randomUUID } from 'node:crypto';
import { findById } from './store.js';

export function uid(prefix = 'id') {
  return `${prefix}_${randomUUID().slice(0, 8)}`;
}

// Demo auth: the frontend stores the logged-in user id in localStorage and
// sends it as `x-user-id`. This is NOT real authentication — it's a prototype.
export function currentUser(req) {
  const id = req.header('x-user-id');
  if (!id) return null;
  return findById('users', id);
}

export function requireUser(req, res) {
  const user = currentUser(req);
  if (!user) {
    res.status(401).json({ error: 'Not authenticated. Please log in.' });
    return null;
  }
  return user;
}

export function requireRole(req, res, ...roles) {
  const user = requireUser(req, res);
  if (!user) return null;
  if (!roles.includes(user.role)) {
    res.status(403).json({ error: 'Insufficient permissions.' });
    return null;
  }
  return user;
}

// Generate a booking code like TY-XXXXXX (alphanumeric upper).
export function bookingCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `TY-${s}`;
}
