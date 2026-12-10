import { initApp } from './app.js';
import { api, setSession } from './store.js';
import { t, applyI18n } from './i18n.js';

initApp();
applyI18n();

const emailEl = document.getElementById('email');
const REDIRECT = { tourist: 'index.html', partner: 'partner.html', admin: 'admin.html' };

async function doLogin(email) {
  try {
    const { user } = await api('POST', '/api/auth/login', { email }, { auth: false });
    setSession(user);
    location.href = REDIRECT[user.role] || 'index.html';
  } catch (e) {
    alert(e.message || 'Connexion impossible');
  }
}

document.getElementById('login-btn').addEventListener('click', () => doLogin(emailEl.value.trim()));

document.querySelectorAll('[data-demo]').forEach((b) => {
  b.addEventListener('click', () => doLogin(b.dataset.demo));
});

// Enter key
emailEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') doLogin(emailEl.value.trim()); });
