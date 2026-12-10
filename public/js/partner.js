import { initApp, requireSession } from './app.js';
import { api, toast } from './store.js';
import { t, applyI18n } from './i18n.js';
import { money } from './currency.js';

const session = requireSession('partner');
if (!session) { /* redirected */ }
initApp();
applyI18n();

// Tabs
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((x) => x.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.tab-pane').forEach((p) => (p.style.display = 'none'));
    document.getElementById('tab-' + tab.dataset.tab).style.display = 'block';
  });
});

// Stats
async function loadStats() {
  try {
    const s = await api('GET', '/api/partners/me/stats');
    document.getElementById('stats').innerHTML = `
      <div class="stat"><div class="v">${s.listings_count}</div><div class="l">Offres (${s.active_listings} actives)</div></div>
      <div class="stat"><div class="v">${s.bookings_count}</div><div class="l" data-i18n="partner.bookings">Réservations</div></div>
      <div class="stat"><div class="v">${money(s.revenue_mad)}</div><div class="l" data-i18n="partner.revenue">Revenus</div></div>
      <div class="stat"><div class="v">${money(s.commission_mad)}</div><div class="l">Commission (12%)</div></div>`;
    applyI18n();
  } catch {}
}

// Offers
async function loadOffers() {
  const box = document.getElementById('tab-offers');
  try {
    const { items } = await api('GET', '/api/listings/mine');
    if (!items.length) { box.innerHTML = `<div class="empty">Aucune offre pour l'instant.</div>`; return; }
    box.innerHTML = `<div class="table-wrap"><table class="table"><thead><tr><th>Titre</th><th>Ville</th><th>Catégorie</th><th>Prix</th><th>Statut</th></tr></thead><tbody>` +
      items.map((l) => `<tr><td>${l.title}</td><td>${l.city}</td><td>${l.category}</td><td>${money(l.price_mad)}</td>
        <td>${l.is_active ? '<span class="badge-verified">Actif</span>' : '<span class="badge-pending">En attente</span>'}</td></tr>`).join('') +
      `</tbody></table></div>`;
  } catch {}
}

// New offer
document.getElementById('n-submit').addEventListener('click', async () => {
  const body = {
    title: document.getElementById('n-title').value,
    category: document.getElementById('n-cat').value,
    city: document.getElementById('n-city').value,
    price_mad: Number(document.getElementById('n-price').value) || 0,
    type: document.getElementById('n-type').value,
    emoji: document.getElementById('n-emoji').value,
    description: document.getElementById('n-desc').value,
    amenities: ['Wi-Fi']
  };
  if (!body.title || !body.city) return toast('Titre et ville requis');
  try {
    await api('POST', '/api/listings', body);
    toast('Offre créée — en attente de validation admin');
    loadOffers(); loadStats();
  } catch (e) { toast(e.message); }
});

// Check-in
document.getElementById('c-submit').addEventListener('click', async () => {
  const code = document.getElementById('c-code').value.trim().toUpperCase();
  if (!code) return toast('Code requis');
  try {
    const { message } = await api('POST', '/api/bookings/checkin', { code });
    toast(message || 'Check-in validé');
    loadCheckinBookings();
  } catch (e) { toast(e.message); }
});

async function loadCheckinBookings() {
  const box = document.getElementById('c-bookings');
  try {
    const { items } = await api('GET', '/api/bookings');
    if (!items.length) { box.innerHTML = `<div class="empty">Aucune réservation.</div>`; return; }
    box.innerHTML = `<table class="table"><thead><tr><th>Code</th><th>Offre</th><th>Date</th><th>Statut</th><th></th></tr></thead><tbody>` +
      items.map((b) => `<tr><td><strong>${b.code}</strong></td><td>${b.listing?.title || ''}</td><td>${b.booking_date}</td>
        <td>${b.checked_in ? '<span class="badge-verified">Validé</span>' : '<span class="badge-pending">En attente</span>'}</td>
        <td><button class="btn btn-ghost" onclick="document.getElementById('c-code').value='${b.code}'">Utiliser</button></td></tr>`).join('') +
      `</tbody></table>`;
  } catch {}
}

loadStats();
loadOffers();
loadCheckinBookings();
