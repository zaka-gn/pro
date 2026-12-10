import { initApp, requireSession } from './app.js';
import { api, toast } from './store.js';
import { t, applyI18n } from './i18n.js';
import { money } from './currency.js';

const session = requireSession('admin');
if (!session) { /* redirected */ }
initApp();
applyI18n();

// Analytics
async function loadAnalytics() {
  try {
    const a = await api('GET', '/api/settings/analytics');
    document.getElementById('analytics').innerHTML = `
      <div class="stat"><div class="v">${a.bookings_count}</div><div class="l">Réservations</div></div>
      <div class="stat"><div class="v">${money(a.revenue_mad)}</div><div class="l">Revenus totaux</div></div>
      <div class="stat"><div class="v">${money(a.commission_mad)}</div><div class="l">Commissions</div></div>
      <div class="stat"><div class="v">${a.partners_total}</div><div class="l">Partenaires (${a.partners_pending} en attente)</div></div>
      <div class="stat"><div class="v">${a.listings_active}/${a.listings_total}</div><div class="l">Offres actives</div></div>`;
  } catch {}
}

// Partner validation queue
async function loadQueue() {
  const box = document.getElementById('queue');
  try {
    const { items } = await api('GET', '/api/partners');
    const pending = items.filter((p) => p.status === 'pending');
    if (!pending.length) { box.innerHTML = `<div class="empty">Aucun partenaire en attente. ✅</div>`; return; }
    box.innerHTML = `<table class="table"><thead><tr><th>Business</th><th>Ville</th><th>Catégorie</th><th>Monétisation</th><th>Action</th></tr></thead><tbody>` +
      pending.map((p) => `<tr>
        <td><strong>${p.business_name}</strong></td><td>${p.city}</td><td>${p.category}</td>
        <td>${p.monetization_type === 'commission' ? 'Commission' : 'Abonnement'}</td>
        <td>
          <button class="btn btn-mauve" style="padding:6px 12px" onclick="window.__approve('${p.id}')" data-i18n="admin.approve">Approuver</button>
          <button class="btn btn-ghost" style="padding:6px 12px" onclick="window.__reject('${p.id}')" data-i18n="admin.reject">Rejeter</button>
        </td></tr>`).join('') + `</tbody></table>`;
    applyI18n();
  } catch {}
}

window.__approve = async (id) => { await setStatus(id, 'approved'); };
window.__reject = async (id) => { await setStatus(id, 'rejected'); };
async function setStatus(id, status) {
  try { await api('PUT', `/api/partners/${id}/status`, { status }); toast('Statut mis à jour'); loadQueue(); loadAnalytics(); }
  catch (e) { toast(e.message); }
}

// Feature toggles
async function loadToggles() {
  const box = document.getElementById('toggles');
  try {
    const { settings } = await api('GET', '/api/settings');
    box.innerHTML = settings.map((s) => `
      <div class="toggle">
        <div><strong>${s.feature_key}</strong><div style="color:var(--muted);font-size:13px">${s.is_enabled ? 'Activé' : 'Désactivé (OFF par défaut)'}</div></div>
        <label class="switch"><input type="checkbox" data-key="${s.feature_key}" ${s.is_enabled ? 'checked' : ''}/><span class="slider"></span></label>
      </div>`).join('');
    box.querySelectorAll('input[type=checkbox]').forEach((cb) => {
      cb.addEventListener('change', async () => {
        try { await api('PUT', `/api/settings/${cb.dataset.key}`, { is_enabled: cb.checked }); toast('Module mis à jour'); }
        catch (e) { toast(e.message); cb.checked = !cb.checked; }
      });
    });
  } catch {}
}

loadAnalytics();
loadQueue();
loadToggles();
