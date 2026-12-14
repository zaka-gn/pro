import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './config.js';
import authRouter from './routes/auth.js';
import listingsRouter from './routes/listings.js';
import bookingsRouter from './routes/bookings.js';
import messagesRouter from './routes/messages.js';
import reviewsRouter from './routes/reviews.js';
import partnersRouter from './routes/partners.js';
import settingsRouter from './routes/settings.js';
import chatRouter from './routes/chat.js';
import placesRouter from './routes/places.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json({ limit: '512kb' }));
// Code files: never cached (no-store) so browsers/proxies/SW always revalidate
// and users immediately get fresh HTML/JS/CSS — including sw.js itself.
// Images/fonts: cacheable for a day (they change rarely).
app.use(
  express.static(path.join(__dirname, '..', 'public'), {
    setHeaders(res, filePath) {
      if (/\.(html|js|css|json|svg|webmanifest)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'no-store, must-revalidate');
      } else if (/\.(jpg|jpeg|png|webp|gif|ico|woff2?|ttf|otf|mp3|mp4)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=86400');
      }
    }
  })
);

// Health / meta
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', mode: config.useLLM ? 'llm' : 'offline', model: config.useLLM ? config.llm.model : null });
});

// API routes
app.use('/api/auth', authRouter);
app.use('/api/listings', listingsRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/messages', messagesRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/partners', partnersRouter);
app.use('/api/settings', settingsRouter);
app.use('/api', chatRouter); // exposes /api/chat and /api/suggestions
app.use('/api', placesRouter); // public, on-demand Google Places search

// SPA-ish fallback to home (keeps deep links working)
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(config.port, () => {
  console.log(`\n  to you — Moroccan tourism ecosystem`);
  console.log(`  AI assistant : ${config.useLLM ? 'LLM (' + config.llm.model + ')' : 'Offline engine'}`);
  console.log(`  URL  : http://localhost:${config.port}\n`);
});
