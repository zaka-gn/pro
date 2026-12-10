// Smoke test: run every page entry module under a minimal fake DOM.
// Catches runtime errors (import failures, undefined vars) that break card rendering.
import fs from 'node:fs';

const db = JSON.parse(fs.readFileSync(new URL('./src/data/db.json', import.meta.url)));

// ---- fake DOM ----
function makeEl(tag = 'div', id = '') {
  const el = {
    tagName: tag.toUpperCase(), id, innerHTML: '', textContent: '', value: '',
    dataset: {}, style: {}, attrs: {}, children: [],
    classList: {
      _s: new Set(),
      add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); },
      toggle(c) { this._s.has(c) ? this._s.delete(c) : this._s.add(c); },
      contains(c) { return this._s.has(c); }
    },
    addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
    appendChild(c) { this.children.push(c); return c; },
    removeChild(c) {}, remove() {}, focus() {}, blur() {},
    setAttribute(k, v) { this.attrs[k] = v; },
    getAttribute(k) { return this.attrs[k] ?? null; },
    querySelector(sel) { return makeEl('div'); },
    querySelectorAll() { return []; },
    getBoundingClientRect() { return { width: 800, height: 600, left: 0, top: 0 }; },
    closest() { return null; },
    insertAdjacentHTML() {},
    scrollTo() {},
    // <select> helpers used by filter code
    options: [], selectedIndex: -1,
    add(o) { this.options.push(o); }
  };
  return el;
}
const registry = new Map();
const get = (key) => {
  if (!registry.has(key)) registry.set(key, makeEl('div', key));
  return registry.get(key);
};

const documentMock = {
  documentElement: makeEl('html'),
  body: makeEl('body'),
  head: makeEl('head'),
  title: '',
  getElementById: (id) => get('#' + id),
  querySelector: (sel) => {
    if (sel === 'main') { const m = get('main'); m.dataset.category = 'hotel'; m.dataset.titleKey = 'nav.hotels'; return m; }
    return get(sel);
  },
  querySelectorAll: () => [],
  createElement: (t) => makeEl(t),
  createTextNode: (t) => makeEl('#text'),
  addEventListener() {},
  cookie: ''
};

const locationMock = { pathname: '/hotels.html', href: 'http://localhost:3000/hotels.html', search: '', hash: '', origin: 'http://localhost:3000', hostname: 'localhost', port: '3000', assign() {}, replace() {} };
const storage = () => { const m = new Map(); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), clear: () => m.clear() }; };

globalThis.document = documentMock;
globalThis.window = { addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; }, matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }), scrollTo() {}, location: locationMock };
globalThis.location = locationMock;
globalThis.localStorage = storage();
globalThis.sessionStorage = storage();
globalThis.localStorage.setItem('toyou_session', JSON.stringify({ id: 'u_tourist', full_name: 'Salma Benali', role: 'tourist' }));
process.on('unhandledRejection', (e) => console.log('      (async warn):', e?.message));
Object.defineProperty(globalThis, 'navigator', { value: { serviceWorker: { register: async () => ({}), ready: Promise.resolve({}), addEventListener() {} }, language: 'fr', userAgent: 'smoke' }, configurable: true });
globalThis.history = { replaceState() {}, pushState() {} };
globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
globalThis.requestAnimationFrame = (cb) => setTimeout(cb, 0);
globalThis.alert = () => {}; globalThis.confirm = () => true; globalThis.prompt = () => null;
globalThis.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
globalThis.scrollTo = () => {};
globalThis.print = () => {};

// ---- fake fetch serving real db.json ----
globalThis.fetch = async (path) => {
  const url = String(path);
  const json = (data) => ({ ok: true, status: 200, json: async () => data });
  if (url.startsWith('/api/listings')) {
    const u = new URL(url, 'http://localhost:3000');
    let items = db.listings.filter((l) => l.is_active);
    const cat = u.searchParams.get('category');
    if (cat) items = items.filter((l) => l.category === cat);
    const cities = [...new Set(db.listings.map((l) => l.city))];
    return json({ items, count: items.length, cities, categories: ['hotel', 'activity', 'cafe'] });
  }
  if (url.startsWith('/api/partners/companies')) {
    const byPartner = {};
    for (const l of db.listings) (byPartner[l.partner_id] ||= []).push(l);
    const companies = db.partners.filter((p) => p.status === 'approved').map((p) => {
      const offers = byPartner[p.id] || [];
      return { ...p, offers_count: offers.length, active_offers: offers.length, avg_rating: 4.5, image: offers[0]?.image || '', offers: offers.slice(0, 4).map((o) => ({ id: o.id, title: o.title, price_mad: o.price_mad, emoji: o.emoji, city: o.city, image: o.image })) };
    });
    return json({ companies });
  }
  if (url.startsWith('/api/settings')) return json({ settings: db.system_settings || [] });
  if (url.startsWith('/api/messages')) return json({ items: [] });
  if (url.startsWith('/api/bookings')) return json({ items: db.bookings });
  if (url.startsWith('/api/reviews')) return json({ items: db.reviews });
  if (url.startsWith('/api/partners/me')) return json({ listings_count: 3, active_listings: 3, bookings_count: 1, revenue_mad: 6600, commission_mad: 0, partner: db.partners[0] });
  if (url.startsWith('/api/suggestions')) return json({ suggestions: [] });
  return json({});
};

// ---- run each entry ----
const pages = [
  ['home.js', '/index.html'],
  ['listings.js', '/hotels.html'],
  ['listing.js', '/listing.html?id=l_demo_1'],
  ['trips.js', '/trips.html'],
  ['chat.js', '/chat.html'],
  ['partner.js', '/partner.html'],
  ['admin.js', '/admin.html'],
  ['login.js', '/login.html'],
  ['companies.js', '/companies.html']
];

let failed = 0;
for (const [mod, path] of pages) {
  locationMock.pathname = path.split('?')[0];
  locationMock.search = path.includes('?') ? '?' + path.split('?')[1] : '';
  locationMock.href = 'http://localhost:3000' + path;
  try {
    await import(new URL('./public/js/' + mod, import.meta.url));
    // let microtasks/promises resolve
    await new Promise((r) => setTimeout(r, 50));
    console.log('OK   ', mod);
  } catch (e) {
    failed++;
    console.log('FAIL ', mod, '->', e.message);
    if (e.stack) console.log('      ', e.stack.split('\n')[1]?.trim());
  }
}
console.log(failed ? `\n${failed} page(s) FAILED` : '\nAll pages imported without runtime errors');
process.exit(failed ? 1 : 0);
