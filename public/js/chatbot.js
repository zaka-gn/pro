// Floating AI assistant — calls the same /api/chat engine as Marhaba.
import { t, getLang } from './i18n.js';
import { api } from './store.js';

let history = [];

export function initChatbot() {
  if (document.getElementById('ty-fab')) return;
  const fab = document.createElement('button');
  fab.id = 'ty-fab';
  fab.className = 'fab';
  fab.textContent = '🤖';
  fab.title = t('chatbot.title');

  const panel = document.createElement('div');
  panel.className = 'chat-panel';
  panel.id = 'ty-panel';
  panel.innerHTML = `
    <div class="cp-head"><span>${t('chatbot.title')}</span><button id="ty-close">✕</button></div>
    <div class="cp-msgs" id="ty-msgs"></div>
    <form class="cp-input" id="ty-form">
      <input id="ty-input" placeholder="${t('chatbot.placeholder')}" autocomplete="off" />
      <button type="submit">➤</button>
    </form>`;
  document.body.appendChild(fab);
  document.body.appendChild(panel);

  const msgs = panel.querySelector('#ty-msgs');
  const input = panel.querySelector('#ty-input');
  const form = panel.querySelector('#ty-form');

  function addBubble(text, me) {
    const row = document.createElement('div');
    row.className = 'msg-row' + (me ? ' me' : '');
    const b = document.createElement('div');
    b.className = 'bubble';
    b.textContent = text;
    row.appendChild(b);
    msgs.appendChild(row);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function typing(on) {
    const existing = msgs.querySelector('.typing');
    if (on && !existing) {
      const row = document.createElement('div');
      row.className = 'msg-row typing';
      row.innerHTML = '<div class="bubble"><span></span><span></span><span></span></div>';
      msgs.appendChild(row);
      msgs.scrollTop = msgs.scrollHeight;
    } else if (!on && existing) existing.remove();
  }

  fab.addEventListener('click', () => {
    panel.classList.toggle('open');
    if (panel.classList.contains('open') && !msgs.childElementCount) {
      addBubble(t('hero.sub'), false);
    }
    input.focus();
  });
  panel.querySelector('#ty-close').addEventListener('click', () => panel.classList.remove('open'));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addBubble(text, true);
    history.push({ role: 'user', content: text });
    input.value = '';
    typing(true);
    try {
      const data = await api('POST', '/api/chat', { message: text, lang: getLang(), history: history.slice(-6) }, { auth: false });
      typing(false);
      addBubble(data.reply, false);
      history.push({ role: 'assistant', content: data.reply });
    } catch {
      typing(false);
      addBubble('Désolé, je n’arrive pas à répondre pour le moment.', false);
    }
  });
}
