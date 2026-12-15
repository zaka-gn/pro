// Shared UI helpers.
import { money } from './currency.js';
import { t } from './i18n.js';
import { isWishlisted } from './store.js';

export function starsHTML(rating) {
  const r = Math.round(rating || 0);
  let s = '';
  for (let i = 1; i <= 5; i++) s += i <= r ? '★' : '<span class="empty">★</span>';
  return `<span class="stars">${s}</span>`;
}

const CAT_LABEL = { hotel: 'Hôtel & Riad', activity: 'Activité', cafe: 'Café & Resto' };
export function catLabel(cat) { return CAT_LABEL[cat] || cat; }

export function cardHTML(l) {
  const unit = l.category === 'hotel' ? t('common.perNight') : (l.category === 'activity' ? t('common.perPerson') : '');
  const price = l.price_mad === 0 ? t('common.free') : `${t('common.from')} ${money(l.price_mad)} ${unit}`;
  const wish = isWishlisted(l.id) ? '♥' : '♡';
  return `
  <article class="card listing-card" data-id="${l.id}">
    <a href="listing.html?id=${l.id}" class="card-media">
      <img src="${l.image || ''}" alt="${l.title}" loading="lazy" onerror="this.style.display='none';" />
    </a>
    <div class="card-body">
      <span class="card-cat">${catLabel(l.category)}</span>
      <a href="listing.html?id=${l.id}" class="card-title">${l.title}</a>
      <div class="card-meta">📍 ${l.city} ${l.rating_avg ? '· ' + starsHTML(l.rating_avg) : ''}</div>
      <div class="card-foot">
        <span class="price">${price}</span>
        <a href="listing.html?id=${l.id}" class="btn btn-mauve" style="padding:8px 14px">${t('common.book')}</a>
      </div>
    </div>
  </article>`;
}

export function renderGrid(container, listings) {
  if (!listings.length) {
    container.innerHTML = `<div class="empty"><div class="big">🔍</div>${t('common.search')}</div>`;
    return;
  }
  container.innerHTML = listings.map(cardHTML).join('');
}
