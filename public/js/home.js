import { initApp } from './app.js';
import { api } from './store.js';
import { renderGrid } from './ui.js';
import { t } from './i18n.js';

initApp();

async function initHomeSearch() {
  const form = document.getElementById('home-search-form');
  const citySelect = document.getElementById('home-city');
  if (!form || !citySelect) return;
  try {
    const { cities = [] } = await api('GET', '/api/listings?activeOnly=true', null, { auth: false });
    citySelect.innerHTML = `<option value="">${t('common.city')}</option>` + cities.map((city) => `<option value="${city}">${city}</option>`).join('');
  } catch { /* search remains usable without optional city suggestions */ }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    const city = citySelect.value;
    const date = document.getElementById('home-date').value;
    const guests = document.getElementById('home-guests').value;
    if (city) params.set('city', city);
    if (date) params.set('date', date);
    if (guests) params.set('guests', guests);
    const suffix = params.toString() ? `?${params}` : '';
    location.href = `hotels.html${suffix}`;
  });
}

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

initHomeSearch();
loadFeatured();
