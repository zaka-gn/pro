// Shared app shell: header, language/currency selectors, session menu, PWA, bootstrap.
import { getLang, setLang, t, applyI18n, LANG_NAMES } from './i18n.js';
import { getCurrency, setCurrency, CURRENCIES } from './currency.js';
import { getSession, logout } from './store.js';
import { initChatbot } from './chatbot.js';

function currentPage() {
  const p = location.pathname.split('/').pop() || 'index.html';
  return p;
}

function navLinks() {
  const page = currentPage();
  const link = (href, key) => `<a href="${href}" class="${page === href ? 'active' : ''}" data-i18n="${key}">${t(key)}</a>`;
  return `
    ${link('hotels.html', 'nav.hotels')}
    ${link('activities.html', 'nav.activities')}
    ${link('cafes.html', 'nav.cafes')}
    ${link('trips.html', 'nav.trips')}`;
}

function headerHTML() {
  const session = getSession();
  const lang = getLang();
  const cur = getCurrency();
  const langOpts = ['fr', 'en', 'ar', 'es'].map((l) => `<option value="${l}" ${l === lang ? 'selected' : ''}>${LANG_NAMES[l]}</option>`).join('');
  const curOpts = CURRENCIES.map((c) => `<option value="${c}" ${c === cur ? 'selected' : ''}>${c}</option>`).join('');

  let right;
  if (session) {
    const initial = (session.full_name || '?').charAt(0).toUpperCase();
    const menu = `
      <a href="trips.html" data-i18n="nav.trips">${t('nav.trips')}</a>
      <a href="chat.html" data-i18n="nav.messages">${t('nav.messages')}</a>
      ${session.role === 'partner' ? `<a href="partner.html">${t('partner.title')}</a>` : ''}
      ${session.role === 'admin' ? `<a href="admin.html">${t('admin.title')}</a>` : ''}
      <button id="logout-btn" data-i18n="nav.logout">${t('nav.logout')}</button>`;
    right = `
      <a href="chat.html" class="icon-btn" title="${t('nav.messages')}">💬</a>
      <a href="trips.html" class="icon-btn" title="${t('nav.trips')}">🎫
        <span class="badge" id="ticket-badge"></span>
      </a>
      <div class="avatar" id="avatar-btn">${initial}
        <div class="avatar-menu" id="avatar-menu">${menu}</div>
      </div>`;
  } else {
    right = `<a href="login.html" class="btn btn-mauve" data-i18n="nav.login">${t('nav.login')}</a>`;
  }

  return `
  <header class="header">
    <div class="container header-inner">
      <div class="nav-left">
        <a href="index.html" class="logo logo-lockup" aria-label="to you Morocco — Accueil"><img class="logo-symbol" src="/img/to-you-symbol.png" alt="" /><img class="logo-wordmark" src="/img/to-you-wordmark.png" alt="to you Morocco" /></a>
        <nav class="nav" id="primary-nav">${navLinks()}</nav>
      </div>
      <form class="search-pill" id="global-search" role="search">
        <input type="search" placeholder="${t('common.search')}" aria-label="${t('common.search')}" />
        <button type="submit" aria-label="Search">🔍</button>
      </form>
      <div class="header-right">
        <div class="selectors">
          <select id="lang-select" aria-label="Langue">${langOpts}</select>
          <select id="cur-select" aria-label="Devise">${curOpts}</select>
        </div>
        ${right}
      </div>
    </div>
  </header>`;
}

export function renderHeader() {
  const el = document.getElementById('app-header');
  if (el) el.innerHTML = headerHTML();
  bindHeader();
  applyI18n();
  updateTicketBadge();
}

function renderFooter() {
  if (document.getElementById('app-footer')) return;
  const f = document.createElement('footer');
  f.id = 'app-footer';
  f.className = 'footer';
  f.innerHTML = `
    <div class="container footer-inner">
      <div class="f-brand">to<span>you</span> · 🇲🇦</div>
      <div class="f-rights" data-i18n="footer.rights">Plateforme de démonstration — Maroc 🇲🇦</div>
    </div>`;
  document.body.appendChild(f);
  applyI18n();
}

function bindHeader() {
  const langSel = document.getElementById('lang-select');
  const curSel = document.getElementById('cur-select');
  if (langSel) langSel.addEventListener('change', () => {
    setLang(langSel.value);
    renderHeader();
    window.dispatchEvent(new CustomEvent('toyou:lang'));
  });
  if (curSel) curSel.addEventListener('change', () => {
    setCurrency(curSel.value);
    window.dispatchEvent(new CustomEvent('toyou:currency'));
  });

  if (!window.__toyouHeaderScrollBound) {
    const updateStickyHeader = () => document.querySelector('.home-page .header')?.classList.toggle('is-scrolled', window.scrollY > 18);
    window.addEventListener('scroll', updateStickyHeader, { passive: true });
    window.__toyouHeaderScrollBound = true;
  }

  const avatar = document.getElementById('avatar-btn');
  if (avatar) avatar.addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('avatar-menu').classList.toggle('open');
  });
  document.addEventListener('click', () => {
    const m = document.getElementById('avatar-menu');
    if (m) m.classList.remove('open');
  });
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', () => { logout(); location.href = 'index.html'; });

  // Global search pill: filter the current category page live,
  // otherwise jump to the hotels catalogue with ?q=.
  const gs = document.getElementById('global-search');
  if (gs) gs.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (gs.querySelector('input')?.value || '').trim();
    const qField = document.getElementById('f-q');
    if (qField) {
      qField.value = val;
      qField.dispatchEvent(new Event('input'));
    } else {
      location.href = 'hotels.html' + (val ? `?q=${encodeURIComponent(val)}` : '');
    }
  });
}

export function updateTicketBadge() {
  const badge = document.getElementById('ticket-badge');
  if (!badge) return;
  try {
    const n = JSON.parse(localStorage.getItem('toyou_tickets') || '[]').length;
    badge.textContent = n || '';
    badge.style.display = n ? 'grid' : 'none';
  } catch {}
}

// Redirect to login if no session, or wrong role.
export function requireSession(role) {
  const session = getSession();
  if (!session) { location.href = 'login.html'; return null; }
  if (role && session.role !== role) {
    location.href = 'login.html';
    return null;
  }
  return session;
}

export function initApp({ requireRole = null } = {}) {
  if (requireRole) {
    const s = requireSession(requireRole);
    if (!s) return; // redirected
  }
  renderHeader();
  renderFooter();
  // PWA
  if ('serviceWorker' in navigator) {
    // ?v= busts intermediary caches; controllerchange auto-reloads once so
    // users immediately get the fresh app shell when the SW updates.
    navigator.serviceWorker.register('/sw.js?v=8').catch(() => {});
    let refreshed = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshed) return;
      refreshed = true;
      location.reload();
    });
  }
  // AI chatbot temporarily disabled (remove "//" to re-enable).
  // initChatbot();
  window.dispatchEvent(new CustomEvent('toyou:lang'));
  window.dispatchEvent(new CustomEvent('toyou:currency'));
}
