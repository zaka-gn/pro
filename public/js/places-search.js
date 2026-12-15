import { api } from './store.js';

const main = document.querySelector('main[data-category]');
const grid = document.getElementById('results');
if (!main || !grid) throw new Error('Places search requires a category listings page.');

const section = document.createElement('section');
section.className = 'places-discovery';
section.innerHTML = `
  <div class="places-discovery-head"><div><span class="places-kicker">Recherche en direct</span><h2>Explorer les lieux au Maroc</h2><p>Résultats Google Maps pour la catégorie de cette page. Ce ne sont pas des partenaires To You vérifiés.</p></div></div>
  <form class="places-search-form" id="places-search-form">
    <label for="places-city">Ville ou région</label>
    <input id="places-city" name="city" type="search" placeholder="Ex. Oujda, Dakhla, Ifrane…" required maxlength="100" autocomplete="address-level2">
    <button class="btn btn-mauve" type="submit">Chercher sur Google Maps</button>
  </form>
  <p class="places-search-status" id="places-search-status" role="status" aria-live="polite"></p>
  <div class="places-results grid" id="places-results"></div>`;
grid.before(section);

const form = section.querySelector('#places-search-form');
const status = section.querySelector('#places-search-status');
const results = section.querySelector('#places-results');

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const city = section.querySelector('#places-city').value.trim();
  if (!city) return;
  status.textContent = 'Recherche en cours…';
  results.replaceChildren();
  form.querySelector('button').disabled = true;
  try {
    const query = new URLSearchParams({ city, category: main.dataset.category });
    const data = await api('GET', `/api/places/search?${query}`, null, { auth: false });
    if (!data.places.length) {
      status.textContent = `Aucun résultat trouvé pour ${city}. Essayez une autre écriture ou une ville voisine.`;
      return;
    }
    status.textContent = `${data.count} résultats pour ${city} · Source : Google Maps. Ces fiches publiques ne sont pas des partenaires vérifiés To You.`;
    results.innerHTML = data.places.map((place) => {
      const maps = place.mapUrl ? `<a class="btn btn-mauve" href="${escapeHTML(place.mapUrl)}" target="_blank" rel="noopener noreferrer">Voir sur Google Maps ↗</a>` : '';
      const website = place.website ? `<a href="${escapeHTML(place.website)}" target="_blank" rel="noopener noreferrer">Site officiel ↗</a>` : '';
      const phone = place.phone ? `<a href="tel:${escapeHTML(place.phone.replace(/[^+\d]/g, ''))}">${escapeHTML(place.phone)}</a>` : '';
      const rating = place.rating ? `<span class="places-rating" aria-label="Note ${escapeHTML(place.rating)} sur 5">★ ${escapeHTML(place.rating)}${place.ratingCount ? ` (${Number(place.ratingCount).toLocaleString('fr-FR')})` : ''}</span>` : '';
      return `<article class="places-result-card"><span class="places-result-type">${escapeHTML(place.type || 'Lieu public')}</span><h3>${escapeHTML(place.name)}</h3><p>${escapeHTML(place.address)}</p><div class="places-result-meta">${rating}${phone}</div><div class="places-result-actions">${maps}${website}</div><small>Information fournie par Google Maps · Non vérifié comme partenaire To You</small></article>`;
    }).join('');
  } catch (error) {
    status.textContent = error.message || 'Échec de la recherche. Vérifiez la configuration Google Places.';
  } finally {
    form.querySelector('button').disabled = false;
  }
});
