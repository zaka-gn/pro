import { initApp } from './app.js';
import { api } from './store.js';
import { t, applyI18n } from './i18n.js';
import { renderGrid } from './ui.js';

const main = document.querySelector('main');
const CATEGORY = main.dataset.category;
const TITLE_KEY = main.dataset.titleKey;

initApp();
document.getElementById('page-title').textContent = t(TITLE_KEY);
applyI18n();

const citySel = document.getElementById('f-city');
const budget = document.getElementById('f-budget');
const q = document.getElementById('f-q');
const results = document.getElementById('results');

let all = [];

async function initCities() {
  try {
    const { cities } = await api('GET', '/api/listings?activeOnly=true', null, { auth: false });
    citySel.innerHTML = `<option value="">${t('common.city')}</option>` + cities.map((c) => `<option value="${c}">${c}</option>`).join('');
  } catch {}
}

function applyFilters() {
  const city = citySel.value;
  const max = budget.value ? Number(budget.value) : null;
  const needle = q.value.toLowerCase();
  const filtered = all.filter((l) => {
    if (city && l.city !== city) return false;
    if (max !== null && l.price_mad > max) return false;
    if (needle && !`${l.title} ${l.city} ${l.description}`.toLowerCase().includes(needle)) return false;
    return true;
  });
  renderGrid(results, filtered);
}

async function load() {
  try {
    const { items } = await api('GET', `/api/listings?category=${CATEGORY}&activeOnly=true`, null, { auth: false });
    all = items;
    applyFilters();
  } catch {
    results.innerHTML = `<div class="empty">Erreur de chargement.</div>`;
  }
}

[citySel, budget, q].forEach((el) => el.addEventListener('input', applyFilters));
document.getElementById('f-reset').addEventListener('click', () => {
  citySel.value = ''; budget.value = ''; q.value = ''; applyFilters();
});

// Re-render on language/currency change (prices, labels).
window.addEventListener('toyou:lang', () => { document.getElementById('page-title').textContent = t(TITLE_KEY); applyFilters(); });
window.addEventListener('toyou:currency', applyFilters);

// Deep-link search from the header pill: /hotels.html?q=…
const initialQ = new URLSearchParams(location.search).get('q');
if (initialQ) q.value = initialQ;

initCities();
load();
