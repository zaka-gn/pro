import express from 'express';
import { getCollection, update } from '../store.js';
import { requireRole } from '../util.js';

const router = express.Router();

// GET /api/settings  -> all feature toggles
router.get('/', (req, res) => {
  res.json({ settings: getCollection('system_settings') });
});

// PUT /api/settings/:key  (admin toggles a feature)
router.put('/:key', (req, res) => {
  const user = requireRole(req, res, 'admin');
  if (!user) return;
  const { is_enabled } = req.body || {};
  const settings = getCollection('system_settings');
  const idx = settings.findIndex((s) => s.feature_key === req.params.key);
  if (idx === -1) return res.status(404).json({ error: 'Unknown feature key' });
  settings[idx].is_enabled = Boolean(is_enabled);
  res.json({ setting: settings[idx] });
});

// GET /api/analytics  (admin global dashboards)
router.get('/analytics', (req, res) => {
  const user = requireRole(req, res, 'admin');
  if (!user) return;
  const bookings = getCollection('bookings');
  const listings = getCollection('listings');
  const partners = getCollection('partners');

  const revenue = bookings.reduce((s, b) => s + (b.total_mad || 0), 0);
  let commissionTotal = 0;
  for (const b of bookings) {
    const l = listings.find((x) => x.id === b.listing_id);
    if (!l) continue;
    const p = partners.find((x) => x.id === l.partner_id);
    if (p && p.monetization_type === 'commission') commissionTotal += (b.total_mad || 0) * 0.12;
  }

  const byCity = {};
  for (const b of bookings) {
    const l = listings.find((x) => x.id === b.listing_id);
    if (l) byCity[l.city] = (byCity[l.city] || 0) + 1;
  }
  const topCities = Object.entries(byCity).sort((a, b) => b[1] - a[1]).slice(0, 5);

  res.json({
    bookings_count: bookings.length,
    revenue_mad: revenue,
    commission_mad: Math.round(commissionTotal),
    partners_total: partners.length,
    partners_pending: partners.filter((p) => p.status === 'pending').length,
    listings_total: listings.length,
    listings_active: listings.filter((l) => l.is_active).length,
    top_cities: topCities
  });
});

export default router;
