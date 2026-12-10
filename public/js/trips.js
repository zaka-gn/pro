import { initApp, requireSession } from './app.js';
import { api, getTickets, getWishlist } from './store.js';
import { t, applyI18n } from './i18n.js';
import { money } from './currency.js';
import { cardHTML } from './ui.js';

const session = requireSession();
if (!session) { /* redirected */ }
initApp();

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((x) => x.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.tab-pane').forEach((p) => (p.style.display = 'none'));
    document.getElementById('tab-' + tab.dataset.tab).style.display = 'block';
  });
});

// ---- Tickets (offline QR) ----
function renderTickets() {
  const box = document.getElementById('tab-tickets');
  const tickets = getTickets();
  if (!tickets.length) {
    box.innerHTML = `<div class="empty"><div class="big">🎫</div>Vous n'avez pas encore de billet. Réservez une offre pour générer votre QR.</div>`;
    return;
  }
  box.innerHTML = tickets.map((tk) => `
    <div class="trip-item">
      <div class="emoji">${tk.emoji || '🎫'}</div>
      <div class="grow">
        <strong>${tk.title}</strong><br/>
        <span style="color:var(--muted)">📍 ${tk.city} · 📅 ${tk.date}</span><br/>
        <span class="qr-code">${tk.code}</span>
      </div>
      <div style="text-align:center">
        <img src="${tk.qrDataUrl}" alt="QR" style="width:96px;border:1px solid var(--border);border-radius:8px"/>
        <div style="font-size:12px;color:var(--muted)">${money(tk.totalMAD)}</div>
      </div>
    </div>`).join('');
}

// ---- Wishlist ----
async function renderWishlist() {
  const box = document.getElementById('tab-wishlist');
  const ids = getWishlist();
  if (!ids.length) { box.innerHTML = `<div class="empty"><div class="big">♡</div>Votre liste est vide.</div>`; return; }
  box.innerHTML = `<div class="grid" id="wl-grid"></div>`;
  const grid = box.querySelector('#wl-grid');
  for (const id of ids) {
    try {
      const l = await api('GET', `/api/listings/${id}`, null, { auth: false });
      grid.insertAdjacentHTML('beforeend', cardHTML(l));
    } catch {}
  }
}

// ---- Itinerary (by date) ----
function renderItinerary() {
  const box = document.getElementById('tab-itinerary');
  const tickets = [...getTickets()].sort((a, b) => a.date.localeCompare(b.date));
  if (!tickets.length) { box.innerHTML = `<div class="empty"><div class="big">🗺️</div>Votre itinéraire apparaîtra ici selon vos réservations.</div>`; return; }
  box.innerHTML = tickets.map((tk, i) => `
    <div class="trip-item">
      <div class="emoji">${i + 1}</div>
      <div class="grow">
        <strong>📅 ${tk.date}</strong><br/>
        ${tk.emoji || '📍'} ${tk.title} — <span style="color:var(--muted)">${tk.city}</span>
      </div>
    </div>`).join('');
}

renderTickets();
renderWishlist();
renderItinerary();
