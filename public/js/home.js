import { initApp } from './app.js';
import { api } from './store.js';
import { renderGrid } from './ui.js';

initApp();

async function loadFeatured() {
  const grid = document.getElementById('featured');
  try {
    const { items } = await api('GET', '/api/listings?activeOnly=true', null, { auth: false });
    // pick a diverse mix
    const picks = [];
    const seen = new Set();
    for (const l of items) {
      if (seen.has(l.category)) continue;
      seen.add(l.category); picks.push(l);
      if (picks.length >= 3) break;
    }
    while (picks.length < 6 && items.length) picks.push(items[picks.length % items.length]);
    renderGrid(grid, picks);
  } catch {
    grid.innerHTML = `<div class="empty">Impossible de charger les offres.</div>`;
  }
}

loadFeatured();
