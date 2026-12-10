import express from 'express';
import { getCollection, insert, update, findById } from '../store.js';
import { currentUser, requireRole, uid } from '../util.js';

const router = express.Router();

const CATEGORIES = ['hotel', 'activity', 'cafe'];
const CITIES = ['Marrakech', 'Agadir', 'Chefchaouen', 'Fès', 'Tanger', 'Casablanca', 'Rabat', 'Merzouga', 'Essaouira'];

// GET /api/listings?category=&city=&maxPrice=&q=&activeOnly=
router.get('/', (req, res) => {
  const { category, city, maxPrice, q, activeOnly } = req.query;
  let items = getCollection('listings').filter((l) => {
    if (activeOnly !== 'false' && !l.is_active) return false;
    if (category && l.category !== category) return false;
    if (city && l.city !== city) return false;
    if (maxPrice && Number(l.price_mad) > Number(maxPrice)) return false;
    if (q) {
      const needle = String(q).toLowerCase();
      const hay = `${l.title} ${l.city} ${l.description} ${l.type}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
  // attach partner name
  const partners = getCollection('partners');
  items = items.map((l) => {
    const p = partners.find((x) => x.id === l.partner_id);
    return { ...l, partner_name: p ? p.business_name : '' };
  });
  res.json({ items, count: items.length, cities: CITIES, categories: CATEGORIES });
});

// GET /api/listings/mine  (partner's own offers, incl. pending)
router.get('/mine', (req, res) => {
  const user = requireRole(req, res, 'partner');
  if (!user) return;
  const partner = getCollection('partners').find((p) => p.user_id === user.id);
  if (!partner) return res.status(400).json({ error: 'No partner profile linked.' });
  const items = getCollection('listings').filter((l) => l.partner_id === partner.id);
  res.json({ items });
});

router.get('/:id', (req, res) => {
  const l = findById('listings', req.params.id);
  if (!l) return res.status(404).json({ error: 'Listing not found' });
  const p = findById('partners', l.partner_id);
  res.json({ ...l, partner_name: p ? p.business_name : '' });
});

// POST /api/listings  (partner only) — new offer, goes to pending validation
router.post('/', (req, res) => {
  const user = requireRole(req, res, 'partner');
  if (!user) return;
  const partners = getCollection('partners');
  const partner = partners.find((p) => p.user_id === user.id);
  if (!partner) return res.status(400).json({ error: 'No partner profile linked to this account.' });
  if (partner.status !== 'approved') {
    return res.status(403).json({ error: 'Your partner account is not approved yet.' });
  }
  const body = req.body || {};
  if (!CATEGORIES.includes(body.category)) return res.status(400).json({ error: 'Invalid category' });
  const item = {
    id: uid('l'),
    partner_id: partner.id,
    title: body.title || 'Sans titre',
    category: body.category,
    city: body.city,
    price_mad: Number(body.price_mad) || 0,
    x: Number(body.x) || 500,
    y: Number(body.y) || 500,
    lat: Number(body.lat) || 0,
    lng: Number(body.lng) || 0,
    rating_avg: 0,
    is_active: false, // waits for admin approval
    type: body.type || '',
    emoji: body.emoji || '📍',
    amenities: Array.isArray(body.amenities) ? body.amenities : (body.amenities ? [body.amenities] : []),
    description: body.description || ''
  };
  insert('listings', item);
  res.status(201).json({ item, message: 'Listing created and pending admin validation.' });
});

// PUT /api/listings/:id  (partner owns it)
router.put('/:id', (req, res) => {
  const user = requireRole(req, res, 'partner');
  if (!user) return;
  const item = findById('listings', req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  const partner = getCollection('partners').find((p) => p.user_id === user.id);
  if (!partner || item.partner_id !== partner.id) return res.status(403).json({ error: 'Not your listing' });
  const updated = update('listings', req.params.id, req.body);
  res.json({ item: updated });
});

export default router;
