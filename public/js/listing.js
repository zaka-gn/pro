import { initApp } from './app.js';
import { api, getSession, toggleWishlist, isWishlisted, addTicket, toast } from './store.js';
import { t, applyI18n } from './i18n.js';
import { money } from './currency.js';
import { starsHTML, catLabel } from './ui.js';

const id = new URLSearchParams(location.search).get('id');
initApp();

const root = document.getElementById('detail');

async function load() {
  if (!id) { root.innerHTML = `<div class="empty">Offre introuvable.</div>`; return; }
  try {
    const l = await api('GET', `/api/listings/${id}`, null, { auth: false });
    const unit = l.category === 'hotel' ? t('common.perNight') : (l.category === 'activity' ? t('common.perPerson') : '');
    const wished = isWishlisted(l.id);
    root.innerHTML = `
      <div class="detail">
        <div>
          <div class="detail-media">
          <img src="${l.image || ''}" alt="${l.title}" loading="lazy" onerror="this.style.display='none';" />
        </div>
          <h1>${l.title}</h1>
          <div class="card-meta" style="margin-top:8px">📍 ${l.city} · ${catLabel(l.category)} ${l.rating_avg ? '· ' + starsHTML(l.rating_avg) : ''}</div>
          <h3 style="margin-top:18px" data-i18n="listing.about">À propos</h3>
          <p style="color:var(--black-2);line-height:1.6;margin-top:6px">${l.description}</p>
          <h3 style="margin-top:18px" data-i18n="listing.amenities">Équipements</h3>
          <div class="amenities">${(l.amenities || []).map((a) => `<span class="chip">${a}</span>`).join('')}</div>
          <div id="reviews"></div>
        </div>
        <div class="booking-box">
          <div class="price">${money(l.price_mad)} <small>${unit}</small></div>
          <p style="color:var(--muted);font-size:13px;margin:6px 0 14px">${l.partner_name ? 'Par ' + l.partner_name : ''}</p>
          <div class="field" style="margin-bottom:12px">
            <label data-i18n="listing.nights">Nuits</label>
            <input id="nights" type="number" min="1" value="1" />
          </div>
          <button class="btn btn-mauve btn-block" id="book-btn" data-i18n="listing.bookNow">Réserver maintenant</button>
          <button class="btn btn-ghost btn-block" id="wish-btn" style="margin-top:10px">${wished ? '♥' : '♡'} <span data-i18n="listing.addWish">Ajouter à ma liste</span></button>
        </div>
      </div>`;
    applyI18n();
    loadReviews(l.id);
    wireActions(l);
  } catch {
    root.innerHTML = `<div class="empty">Offre introuvable.</div>`;
  }
}

function wireActions(l) {
  document.getElementById('book-btn').addEventListener('click', () => book(l));
  document.getElementById('wish-btn').addEventListener('click', () => {
    toggleWishlist(l.id);
    const b = document.getElementById('wish-btn');
    const on = isWishlisted(l.id);
    b.innerHTML = `${on ? '♥' : '♡'} <span>${t('listing.addWish')}</span>`;
    toast(on ? 'Ajouté à ma liste' : 'Retiré de ma liste');
  });
}

async function book(l) {
  const session = getSession();
  if (!session) { toast('Connectez-vous pour réserver'); setTimeout(() => (location.href = 'login.html'), 800); return; }
  const nights = Number(document.getElementById('nights').value) || 1;
  try {
    const { booking, qrDataUrl } = await api('POST', '/api/bookings', { listing_id: l.id, nights });
    // Save offline ticket (PWA)
    addTicket({
      code: booking.code,
      qrDataUrl,
      listingId: l.id,
      title: l.title,
      city: l.city,
      emoji: l.emoji,
      date: booking.booking_date,
      totalMAD: booking.total_mad
    });
    document.getElementById('bm-title').textContent = `${t('listing.qrTitle')} · ${booking.code}`;
    document.getElementById('bm-qr').innerHTML = `<img src="${qrDataUrl}" alt="QR"/><div class="qr-code">${booking.code}</div>`;
    document.getElementById('booking-modal').classList.add('open');
  } catch (e) {
    toast(e.message || 'Réservation impossible');
  }
}

async function loadReviews(listingId) {
  const box = document.getElementById('reviews');
  try {
    const { items } = await api('GET', `/api/reviews?listing_id=${listingId}`, null, { auth: false });
    if (!items.length) return;
    box.innerHTML = `<h3 style="margin-top:18px" data-i18n="common.reviews">Avis</h3>` +
      items.map((r) => `
        <div style="border-top:1px solid var(--border);padding:12px 0">
          <div>${starsHTML(r.rating)} <strong>${r.tourist_name}</strong> ${r.is_verified ? `<span class="badge-verified">✔ ${t('common.verified')}</span>` : ''}</div>
          <div style="color:var(--black-2);margin-top:4px">${r.comment}</div>
        </div>`).join('');
  } catch {}
}

document.getElementById('bm-close').addEventListener('click', () => document.getElementById('booking-modal').classList.remove('open'));
document.getElementById('booking-modal').addEventListener('click', (e) => {
  if (e.target.id === 'booking-modal') e.target.classList.remove('open');
});

load();
