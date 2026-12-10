// Central client: API calls, session, wishlist & offline tickets (localStorage).
import { t } from './i18n.js';

const SESSION_KEY = 'toyou_session';
const WISH_KEY = 'toyou_wishlist';
const TICKET_KEY = 'toyou_tickets';

// ---- API ----
export async function api(method, path, body, { auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const session = getSession();
  if (auth && session) headers['x-user-id'] = session.id;
  const res = await fetch(path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  let data = null;
  try { data = await res.json(); } catch { data = {}; }
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

// ---- Session ----
export function getSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { return null; }
}
export function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}
export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

// ---- Wishlist ----
export function getWishlist() {
  try { return JSON.parse(localStorage.getItem(WISH_KEY)) || []; } catch { return []; }
}
export function isWishlisted(id) {
  return getWishlist().includes(id);
}
export function toggleWishlist(id) {
  const list = getWishlist();
  const i = list.indexOf(id);
  if (i === -1) list.push(id); else list.splice(i, 1);
  localStorage.setItem(WISH_KEY, JSON.stringify(list));
  return i === -1; // true if added
}

// ---- Offline tickets (PWA) ----
export function getTickets() {
  try { return JSON.parse(localStorage.getItem(TICKET_KEY)) || []; } catch { return []; }
}
export function addTicket(ticket) {
  const list = getTickets();
  if (list.find((x) => x.code === ticket.code)) return;
  list.push(ticket);
  localStorage.setItem(TICKET_KEY, JSON.stringify(list));
}

export function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2200);
}
