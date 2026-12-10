import express from 'express';
import { getCollection, insert, update, findById } from '../store.js';
import { currentUser, requireRole, uid } from '../util.js';

const router = express.Router();

// GET /api/partners  (admin: all; others: approved only)
router.get('/', (req, res) => {
  const user = currentUser(req);
  let items = getCollection('partners');
  if (!user || user.role !== 'admin') items = items.filter((p) => p.status === 'approved');
  res.json({ items });
});

// GET /api/partners/companies  (public directory of verified companies + their offers)
router.get('/companies', (req, res) => {
  const partners = getCollection('partners').filter((p) => p.status === 'approved');
  const listings = getCollection('listings');
  const companies = partners.map((p) => {
    const offers = listings.filter((l) => l.partner_id === p.id);
    const active = offers.filter((l) => l.is_active);
    const ratings = active.map((l) => l.rating_avg).filter((r) => r && r > 0);
    const avg = ratings.length ? Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10 : 0;
    return {
      id: p.id,
      business_name: p.business_name,
      city: p.city,
      category: p.category,
      monetization_type: p.monetization_type,
      offers_count: offers.length,
      active_offers: active.length,
      avg_rating: avg,
      image: active[0]?.image || '',
      offers: active.slice(0, 4).map((l) => ({ id: l.id, title: l.title, price_mad: l.price_mad, emoji: l.emoji, city: l.city, image: l.image }))
    };
  });
  res.json({ companies });
});

router.get('/:id', (req, res) => {
  const p = findById('partners', req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json({ partner: p });
});

// POST /api/partners/register  (public signup -> pending)
router.post('/register', (req, res) => {
  const body = req.body || {};
  if (!body.business_name || !body.city || !body.category) {
    return res.status(400).json({ error: 'business_name, city and category required' });
  }
  const user = {
    id: uid('u'),
    full_name: body.contact_name || body.business_name,
    email: body.email || `${body.business_name.replace(/\s+/g, '').toLowerCase()}@partner.ma`,
    role: 'partner',
    preferred_lang: body.lang || 'fr',
    preferred_currency: 'MAD',
    created_at: new Date().toISOString()
  };
  insert('users', user);
  const partner = {
    id: uid('p'),
    user_id: user.id,
    business_name: body.business_name,
    city: body.city,
    category: body.category,
    monetization_type: body.monetization_type || 'subscription',
    status: 'pending'
  };
  insert('partners', partner);
  res.status(201).json({ user, partner, message: 'Partner registered. Awaiting admin validation.' });
});

// PUT /api/partners/:id/status  (admin validation)
router.put('/:id/status', (req, res) => {
  const user = requireRole(req, res, 'admin');
  if (!user) return;
  const { status } = req.body || {};
  if (!['pending', 'approved', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  const updated = update('partners', req.params.id, { status });
  if (!updated) return res.status(404).json({ error: 'Not found' });
  res.json({ partner: updated });
});

// GET /api/partners/me/stats  (dashboard)
router.get('/me/stats', (req, res) => {
  const user = requireRole(req, res, 'partner');
  if (!user) return;
  const partner = getCollection('partners').find((p) => p.user_id === user.id);
  if (!partner) return res.status(404).json({ error: 'No partner profile' });
  const listings = getCollection('listings').filter((l) => l.partner_id === partner.id);
  const bookings = getCollection('bookings').filter((b) => listings.some((l) => l.id === b.listing_id));
  const revenue = bookings.reduce((s, b) => s + (b.total_mad || 0), 0);
  const rate = partner.monetization_type === 'commission' ? 0.12 : 0;
  const commission = Math.round(revenue * rate);
  res.json({
    partner,
    listings_count: listings.length,
    active_listings: listings.filter((l) => l.is_active).length,
    bookings_count: bookings.length,
    revenue_mad: revenue,
    commission_mad: commission
  });
});

export default router;
