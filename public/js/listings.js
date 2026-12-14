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
let partnerCompanies = [];
const partnerDirectory = document.getElementById('partner-directory');
const partnerCity = document.getElementById('partner-city');
const partnerCategory = document.getElementById('partner-category');

async function initCities() {
  try {
    const { cities } = await api('GET', '/api/listings?activeOnly=true', null, { auth: false });
    citySel.innerHTML = `<option value="">${t('common.city')}</option>` + cities.map((c) => `<option value="${c}">${c}</option>`).join('');
    const initialCity = new URLSearchParams(location.search).get('city');
    if (initialCity) citySel.value = initialCity;
  } catch {}
}

async function loadPartnerDirectory() {
  if (!partnerDirectory) return;
  try {
    const { companies = [] } = await api('GET', '/api/partners/companies', null, { auth: false });
    partnerCompanies = companies;
    const cities = [...new Set(companies.map((company) => company.city))].sort();
    partnerCity.innerHTML = `<option value="">Toutes les villes</option>` + cities.map((city) => `<option value="${city}">${city}</option>`).join('');
    renderPartnerDirectory();
  } catch {
    partnerDirectory.innerHTML = '<div class="empty">Impossible de charger les partenaires.</div>';
  }
}

function renderPartnerDirectory() {
  if (!partnerDirectory) return;
  const city = partnerCity.value;
  const category = partnerCategory.value;
  const companies = partnerCompanies.filter((company) => (!city || company.city === city) && (!category || company.category === category));
  if (!companies.length) {
    partnerDirectory.innerHTML = '<div class="empty">Aucun partenaire ne correspond à ces filtres.</div>';
    return;
  }
  const labels = { hotel: 'Hôtel & Riad', activity: 'Activité', cafe: 'Café & Resto' };
  partnerDirectory.innerHTML = companies.map((company) => {
    const offers = (company.offers || []).map((offer) => `<a class="partner-offer" href="listing.html?id=${offer.id}">${offer.title} · ${Number(offer.price_mad || 0).toLocaleString('fr-FR')} MAD</a>`).join('');
    return `<article class="partner-card">
      <a class="partner-card-image" href="listing.html?id=${company.offers?.[0]?.id || ''}"><img src="${company.image || ''}" alt="${company.business_name}" loading="lazy" onerror="this.style.display='none'"></a>
      <div class="partner-card-body"><span class="partner-card-category">${labels[company.category] || company.category}</span>
        <h3>${company.business_name}</h3><p>${company.city} · ${company.active_offers} offre(s)</p>
        <div class="partner-offers">${offers || '<span>Aucune offre active</span>'}</div>
      </div></article>`;
  }).join('');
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

if (partnerCity && partnerCategory) [partnerCity, partnerCategory].forEach((field) => field.addEventListener('input', renderPartnerDirectory));
initCities();
load();
loadPartnerDirectory();
