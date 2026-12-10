import { initApp } from './app.js';
import { api } from './store.js';
import { t, applyI18n } from './i18n.js';
import { money } from './currency.js';
import { starsHTML, catLabel } from './ui.js';

initApp();
applyI18n();

const citySel = document.getElementById('f-city');
const catSel = document.getElementById('f-cat');
const grid = document.getElementById('companies');

let companies = [];

async function load() {
  try {
    const { companies: list } = await api('GET', '/api/partners/companies', null, { auth: false });
    companies = list;
    const cities = [...new Set(companies.map((c) => c.city))].sort();
    citySel.innerHTML = `<option value="">${t('common.city')}</option>` + cities.map((c) => `<option value="${c}">${c}</option>`).join('');
    render();
  } catch {
    grid.innerHTML = `<div class="empty">Erreur de chargement.</div>`;
  }
}

function render() {
  const city = citySel.value;
  const cat = catSel.value;
  const filtered = companies.filter((c) => {
    if (city && c.city !== city) return false;
    if (cat && c.category !== cat) return false;
    return true;
  });
  if (!filtered.length) { grid.innerHTML = `<div class="empty"><div class="big">🏢</div>${t('companies.empty')}</div>`; return; }
  grid.innerHTML = filtered.map(cardHTML).join('');
}

function cardHTML(c) {
  const mon = c.monetization_type === 'commission' ? t('companies.commission') : t('companies.abonnement');
  const offers = (c.offers || []).map((o) => `
    <a href="listing.html?id=${o.id}" class="chip" style="text-decoration:none">
      ${o.emoji || '📍'} ${o.title} · ${money(o.price_mad)}
    </a>`).join(' ');
  return `
  <article class="card">
    <div class="card-media">
      <img src="${c.image || ''}" alt="${c.business_name}" loading="lazy" onerror="this.style.display='none';" />
    </div>
    <div class="card-body">
      <span class="card-cat">${catLabel(c.category)}</span>
      <div class="card-title">${c.business_name}</div>
      <div class="card-meta">📍 ${c.city} ${c.avg_rating ? '· ' + starsHTML(c.avg_rating) : ''}</div>
      <div class="card-meta">
        <span class="chip" style="background:var(--mauve-l);color:var(--mauve-d)">${c.active_offers} ${t('companies.offers')}</span>
        <span class="chip">${mon}</span>
      </div>
      <div class="amenities" style="margin-top:8px">${offers || '<span class="card-meta">—</span>'}</div>
      <div class="card-foot">
        <a href="listing.html?id=${c.offers?.[0]?.id || ''}" class="btn btn-mauve" style="padding:8px 14px" data-i18n="companies.viewOffers">${t('companies.viewOffers')}</a>
      </div>
    </div>
  </article>`;
}

[citySel, catSel].forEach((el) => el.addEventListener('input', render));
document.getElementById('f-reset').addEventListener('click', () => { citySel.value = ''; catSel.value = ''; render(); });
window.addEventListener('toyou:lang', render);
window.addEventListener('toyou:currency', render);

load();
