import { initApp, requireSession } from './app.js';
import { api } from './store.js';
import { t, applyI18n } from './i18n.js';

const session = requireSession();
if (!session) { /* redirected */ }
initApp();
applyI18n();

const me = session;
const convosEl = document.getElementById('convos');
const headEl = document.getElementById('chat-head');
const msgsEl = document.getElementById('msgs');
const form = document.getElementById('msg-form');
const input = document.getElementById('msg-input');

let conversations = []; // { peerId, peerName, bookingId, last }
let activePeer = null;

async function buildConversations() {
  const [{ items: bookings }, { items: partners }, { items: messages }] = await Promise.all([
    api('GET', '/api/bookings'),
    api('GET', '/api/partners'),
    api('GET', '/api/messages')
  ]);

  const map = {};
  for (const b of bookings) {
    let peerId, peerName, bookingId = b.id;
    if (me.role === 'tourist') {
      const p = partners.find((x) => x.id === b.listing?.partner_id);
      peerId = p?.user_id; peerName = p?.business_name || 'Partenaire';
    } else {
      peerId = b.tourist_id; peerName = 'Touriste';
    }
    if (!peerId) continue;
    if (!map[peerId]) map[peerId] = { peerId, peerName, bookingId, last: '' };
  }
  // attach last message preview
  for (const m of messages) {
    const peer = map[m.sender_id === me.id ? m.receiver_id : m.sender_id];
    if (peer && (!peer.last || m.created_at > peer._ts)) { peer.last = m.content; peer._ts = m.created_at; }
  }
  conversations = Object.values(map);
  renderConvos();
}

function renderConvos() {
  if (!conversations.length) {
    convosEl.innerHTML = `<div class="empty" style="padding:30px">Aucune conversation.</div>`;
    return;
  }
  convosEl.innerHTML = conversations.map((c) => `
    <div class="convo ${activePeer === c.peerId ? 'active' : ''}" data-peer="${c.peerId}">
      <div class="name">${c.peerName}</div>
      <div class="last">${c.last || '…'}</div>
    </div>`).join('');
  convosEl.querySelectorAll('.convo').forEach((el) => {
    el.addEventListener('click', () => openConversation(el.dataset.peer));
  });
}

async function openConversation(peerId) {
  activePeer = peerId;
  const c = conversations.find((x) => x.peerId === peerId);
  headEl.textContent = c.peerName;
  renderConvos();
  const { items } = await api('GET', `/api/messages?with=${peerId}`);
  msgsEl.innerHTML = items.map((m) => {
    const me2 = m.sender_id === me.id;
    return `<div class="msg-row ${me2 ? 'me' : 'them'}"><div class="bubble">${m.content}</div></div>`;
  }).join('') || `<div class="empty" style="margin:auto">Démarrez la conversation</div>`;
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!activePeer) return;
  const text = input.value.trim();
  if (!text) return;
  const c = conversations.find((x) => x.peerId === activePeer);
  try {
    await api('POST', '/api/messages', { receiver_id: activePeer, booking_id: c.bookingId, content: text });
    input.value = '';
    await openConversation(activePeer);
    await buildConversations();
  } catch (err) { alert(err.message); }
});

buildConversations();
