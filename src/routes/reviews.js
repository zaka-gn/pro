import express from 'express';
import { getCollection, insert, findById, update } from '../store.js';
import { currentUser, requireRole, uid } from '../util.js';

const router = express.Router();

// GET /api/reviews?listing_id=   (public, verified only)
router.get('/', (req, res) => {
  let items = getCollection('reviews').filter((r) => r.is_verified);
  if (req.query.listing_id) items = items.filter((r) => r.listing_id === req.query.listing_id);
  const users = getCollection('users');
  items = items.map((r) => {
    const u = users.find((x) => x.id === r.tourist_id);
    return { ...r, tourist_name: u ? u.full_name : 'Touriste' };
  });
  res.json({ items });
});

// POST /api/reviews  (tourist, only for a checked-in booking)
router.post('/', (req, res) => {
  const user = requireRole(req, res, 'tourist');
  if (!user) return;
  const { booking_id, rating, comment } = req.body || {};
  const booking = findById('bookings', booking_id);
  if (!booking) return res.status(404).json({ error: 'Booking not found' });
  if (booking.tourist_id !== user.id) return res.status(403).json({ error: 'Not your booking' });
  if (!booking.checked_in) {
    return res.status(403).json({ error: 'You can only review after check-in at the partner.' });
  }
  const review = {
    id: uid('r'),
    booking_id,
    tourist_id: user.id,
    listing_id: booking.listing_id,
    rating: Number(rating) || 5,
    comment: comment || '',
    is_verified: true,
    created_at: new Date().toISOString()
  };
  insert('reviews', review);

  // Recompute listing rating average.
  const reviews = getCollection('reviews').filter((r) => r.listing_id === booking.listing_id);
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  update('listings', booking.listing_id, { rating_avg: Math.round(avg * 10) / 10 });

  res.status(201).json({ review });
});

export default router;
