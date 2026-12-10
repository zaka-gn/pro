import express from 'express';
import QRCode from 'qrcode';
import { getCollection, insert, update, findById } from '../store.js';
import { currentUser, requireRole, uid, bookingCode } from '../util.js';

const router = express.Router();

// GET /api/bookings?touristId=   (tourist sees own)
router.get('/', async (req, res) => {
  const user = currentUser(req);
  if (!user) return res.status(401).json({ error: 'Not authenticated' });
  let items = getCollection('bookings');
  if (user.role === 'tourist') items = items.filter((b) => b.tourist_id === user.id);
  if (user.role === 'partner') {
    const partner = getCollection('partners').find((p) => p.user_id === user.id);
    const listingIds = getCollection('listings').filter((l) => l.partner_id === (partner && partner.id)).map((l) => l.id);
    items = items.filter((b) => listingIds.includes(b.listing_id));
  }
  const listings = getCollection('listings');
  items = items.map((b) => {
    const l = listings.find((x) => x.id === b.listing_id);
    return { ...b, listing: l || null };
  });
  res.json({ items });
});

// POST /api/bookings  (tourist) -> creates booking + QR
router.post('/', async (req, res) => {
  const user = requireRole(req, res, 'tourist');
  if (!user) return;
  const { listing_id, booking_date, nights } = req.body || {};
  const listing = findById('listings', listing_id);
  if (!listing) return res.status(404).json({ error: 'Listing not found' });

  const code = bookingCode();
  const total = listing.price_mad * (Number(nights) || 1);
  const booking = {
    id: uid('b'),
    code,
    tourist_id: user.id,
    listing_id,
    booking_date: booking_date || new Date().toISOString().slice(0, 10),
    nights: Number(nights) || 1,
    total_mad: total,
    qr_code: code,
    checked_in: false,
    status: 'confirmed',
    created_at: new Date().toISOString()
  };
  insert('bookings', booking);

  // Generate QR data URL (offline-friendly PNG).
  let qrDataUrl = '';
  try {
    qrDataUrl = await QRCode.toDataURL(code, { width: 240, margin: 1 });
  } catch (e) {
    qrDataUrl = '';
  }
  res.status(201).json({ booking: { ...booking, listing }, qrDataUrl });
});

// POST /api/checkin  (partner scans/enters code) -> confirms presence, unlocks review
router.post('/checkin', async (req, res) => {
  const user = requireRole(req, res, 'partner');
  if (!user) return;
  const partner = getCollection('partners').find((p) => p.user_id === user.id);
  const { code } = req.body || {};
  if (!code) return res.status(400).json({ error: 'Booking code required' });
  const bookings = getCollection('bookings');
  const booking = bookings.find((b) => b.code === String(code).toUpperCase().trim());
  if (!booking) return res.status(404).json({ error: 'Booking not found' });
  const listing = findById('listings', booking.listing_id);
  if (!listing || listing.partner_id !== (partner && partner.id)) {
    return res.status(403).json({ error: 'This booking does not belong to your offers.' });
  }
  if (booking.checked_in) return res.json({ booking, already: true, message: 'Already checked in.' });
  const updated = update('bookings', booking.id, { checked_in: true });
  res.json({ booking: updated, message: 'Check-in confirmed. Verified review unlocked.' });
});

export default router;
