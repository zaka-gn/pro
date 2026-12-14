// Minimal offline-first service worker for the "to you" PWA.
// Network-first for code (HTML/JS/CSS) so users always get fresh assets;
// cache-first for images/fonts; API is network-only with offline fallback.

const CACHE = 'toyou-v8';
const SHELL = [
  '/',
  '/index.html',
  '/hotels.html',
  '/activities.html',
  '/cafes.html',
  '/listing.html',
  '/trips.html',
  '/chat.html',
  '/partner.html',
  '/admin.html',
  '/login.html',
  '/css/theme.css',
  '/css/components.css',
  '/js/i18n.js',
  '/js/currency.js',
  '/js/store.js',
  '/js/app.js',
  '/js/home.js',
  '/js/listings.js',
  '/js/listing.js',
  '/js/trips.js',
  '/js/chat.js',
  '/js/partner.js',
  '/js/admin.js',
  '/js/login.js',
  '/js/chatbot.js',
  '/manifest.json',
  '/icon.svg',
  '/img/to-you-symbol.png',
  '/img/to-you-wordmark.png',
  '/img/e/l_demo_2.jpg',
  '/img/elysium-dinner-show.jpeg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) =>
        // Fill the shell best-effort: one failed file must not abort the whole
        // install (that would keep a stale SW alive forever).
        Promise.all(
          SHELL.map((url) =>
            fetch(url, { cache: 'no-store' })
              .then((res) => (res.ok ? c.put(url, res) : undefined))
              .catch(() => undefined)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      // Force-open tabs to reload once under the fresh SW so users
      // immediately see the new code (runs once per version bump).
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((cs) => cs.forEach((c) => { try { c.navigate(c.url); } catch {} }))
  );
});

const isStaticAsset = (pathname) =>
  /\.(jpg|jpeg|png|webp|gif|svg|ico|woff2?|ttf|otf|mp3|mp4)$/i.test(pathname);

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Same-origin only: never touch cross-origin requests (CDNs…).
  if (url.origin !== self.location.origin) return;

  // API: always network-first (never cached) — offline returns JSON error.
  if (url.pathname.startsWith('/api/')) {
    e.respondWith(
      fetch(req).catch(() => new Response('{"error":"offline"}', { headers: { 'Content-Type': 'application/json' } }))
    );
    return;
  }

  // Images & fonts: cache-first (fast, offline-friendly), fill cache from network.
  if (isStaticAsset(url.pathname)) {
    e.respondWith(
      caches.match(req).then((cached) =>
        cached ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
      )
    );
    return;
  }

  // HTML / JS / CSS: network-first so every reload gets the latest code;
  // fall back to cache when offline.
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('/index.html')))
  );
});
