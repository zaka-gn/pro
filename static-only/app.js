const LISTINGS = window.TY_LISTINGS || [];

/*
 * Édition 100 % navigateur : aucune API, aucun serveur applicatif, aucune dépendance.
 * Les réservations, favoris et session de démo restent dans localStorage sur ce navigateur.
 */
const $ = (selector, root = document) => root.querySelector(selector);
const app = $('#app');
const dialog = $('#modal');
const cities = [...new Set(LISTINGS.map((item) => item.city))].sort((a, b) => a.localeCompare(b, 'fr'));
const categoryNames = { hotel: 'Hôtels & Riads', activity: 'Activités', cafe: 'Cafés & Restos' };
const state = {
  view: 'home', query: '', city: '', category: 'all', date: '', guests: '2',
  language: localStorage.getItem('ty-language') || 'fr',
  user: readStore('ty-user', null),
  wish: readStore('ty-wish', []),
  bookings: readStore('ty-bookings', [])
};

function readStore(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}
function saveStore(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function formatPrice(value) { return `${Number(value || 0).toLocaleString('fr-FR')} MAD`; }
function imagePath(item) { return `../public${item.image || ''}`; }
function mapsSearchUrl(category, city = '') {
  const phrase = { hotel: 'hotels and riads', activity: 'tourist attractions and activities', cafe: 'cafes and restaurants', all: 'tourist places' }[category] || 'tourist places';
  const query = `${phrase}${city ? ` in ${city}` : ''}, Morocco`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
function title(item) { return esc(item.title); }
function getListing(id) { return LISTINGS.find((item) => item.id === id); }
function toast(message) {
  const box = $('#toast'); box.textContent = message; box.classList.add('show');
  clearTimeout(toast.timer); toast.timer = setTimeout(() => box.classList.remove('show'), 2400);
}
function setView(view) {
  state.view = view;
  document.querySelectorAll('.nav-link').forEach((button) => button.classList.toggle('active', button.dataset.view === view));
  history.replaceState(null, '', view === 'home' ? '#home' : `#${view}`);
  render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function listingCard(item) {
  const isSaved = state.wish.includes(item.id);
  return `<article class="card" data-open="${esc(item.id)}">
    <div class="card-image"><img src="${esc(imagePath(item))}" alt="${title(item)}" loading="lazy" onerror="this.style.opacity='.2'">
      <button class="heart ${isSaved ? 'on' : ''}" data-wish="${esc(item.id)}" aria-label="Ajouter aux favoris">${isSaved ? '♥' : '♡'}</button></div>
    <div class="card-meta"><strong>${esc(item.city)}</strong><span>★ ${Number(item.rating_avg || 4.7).toFixed(1)}</span></div>
    <p class="card-title">${title(item)}</p><div class="price"><b>${formatPrice(item.price_mad)}</b> ${item.category === 'hotel' ? '/ nuit' : '/ personne'}</div>
  </article>`;
}
function section(titleText, items, linkView = 'activity') {
  return `<section class="section"><div class="section-head"><div><h2>${esc(titleText)}</h2><p>Des expériences choisies pour vous</p></div><button class="text-button" data-view="${linkView}">Tout découvrir →</button></div>
    <div class="grid">${items.slice(0, 4).map(listingCard).join('')}</div></section>`;
}
function searchForm() {
  return `<form id="search-form" class="searchbar" role="search"><label class="search-field"><span>⌖ Destination</span><input id="search-city" list="home-cities" placeholder="Ville" value="${esc(state.city)}" aria-label="Destination"><datalist id="home-cities">${cities.map((city) => `<option value="${esc(city)}">`).join('')}</datalist></label>
  <label class="search-field"><span>▦ Dates</span><input id="search-date" type="date" aria-label="Dates"></label>
  <label class="search-field search-guests"><span>♙ Voyageurs</span><select id="search-guests" aria-label="Voyageurs"><option value="1">1 voyageur</option><option value="2" selected>2 voyageurs</option><option value="3">3 voyageurs</option><option value="4">4 voyageurs</option><option value="5">5 voyageurs</option><option value="6">6 voyageurs</option></select></label>
  <button class="btn search-submit" type="submit">Rechercher</button></form>`;
}
function homePage() {
  return `<div class="container"><section class="hero"><p class="hero-eyebrow">TO YOU · MOROCCO</p><h1>Découvrez le Maroc,<br><span>sur mesure.</span></h1><p>Hôtels & Riads, Activités et Cafés & Restos vérifiés — réservez en un clic, gardez vos billets QR même hors-ligne.</p>${searchForm()}</section>
    <div class="chips">${['Marrakech', 'Agadir', 'Essaouira', 'Merzouga', 'Fès', 'Chefchaouen'].map((city) => `<button class="chip-button" data-city="${esc(city)}">${esc(city)}</button>`).join('')}</div>
    ${section('Séjours inoubliables', LISTINGS.filter((item) => item.category === 'hotel'), 'hotel')}
    ${section('Activités à vivre', LISTINGS.filter((item) => item.category === 'activity'), 'activity')}
    ${section('Saveurs du Maroc', LISTINGS.filter((item) => item.category === 'cafe'), 'cafe')}
    ${portalTeaser()}</div>`;
}
function portalTeaser() {
  return `<section class="section"><div class="section-head"><div><h2>Un espace pour chacun</h2><p>Voyageur, partenaire ou administrateur : retrouvez vos outils.</p></div></div>
    <div class="chips"><button class="chip-button" data-view="trips">Mes voyages</button><button class="chip-button" data-view="partner">Espace partenaire</button><button class="chip-button" data-view="admin">Administration</button></div></section>`;
}
function catalogPage(category) {
  const categoryFilter = category === 'all' ? state.category : category;
  const matches = LISTINGS.filter((item) => (!categoryFilter || categoryFilter === 'all' || item.category === categoryFilter)
    && (!state.city || item.city.toLocaleLowerCase().includes(state.city.toLocaleLowerCase()))
    && (`${item.title} ${item.city} ${item.description || ''}`).toLocaleLowerCase().includes(state.query.toLocaleLowerCase()));
  const heading = categoryFilter === 'all' ? 'Toutes les expériences' : categoryNames[categoryFilter];
  const categoryHighlight = categoryFilter === 'activity' ? `<aside class="category-highlight"><div><span>Guide partenaire · Activités</span><h3>Guide Movocco</h3><p>Consultez le guide d’activités du partenaire.</p></div><a class="btn" href="https://movocco.vercel.app/" target="_blank" rel="noopener noreferrer">Ouvrir le guide ↗</a></aside>` : categoryFilter === 'cafe' ? `<article class="cafe-highlight"><a href="https://zaka-gn.github.io/Elysium/" target="_blank" rel="noopener noreferrer"><img src="../public/img/elysium-dinner-show.jpeg" alt="Elysium Dinner Show à Agadir" loading="lazy"></a><div><span>À découvrir · Agadir</span><h3>Elysium Dinner Show</h3><p>Dîner, musique et spectacle à Agadir. Consultez le site officiel pour le menu et les informations de réservation.</p><a class="btn" href="https://zaka-gn.github.io/Elysium/" target="_blank" rel="noopener noreferrer">Voir le menu & le site ↗</a></div></article>` : '';
  return `<div class="container"><div class="section-head"><div><h2>${esc(heading)}</h2><p>${matches.length} idées pour votre prochain séjour au Maroc</p></div></div>
    ${categoryHighlight}
    <div class="filters"><div class="field"><label for="filter-search">Recherche</label><input id="filter-search" value="${esc(state.query)}" placeholder="Nom, ville, expérience…"></div>
      <div class="field"><label for="filter-city">Ville (toute ville du Maroc)</label><input id="filter-city" list="morocco-cities" value="${esc(state.city)}" placeholder="Ex. Oujda, Dakhla, Ifrane…"><datalist id="morocco-cities">${cities.map((city) => `<option value="${esc(city)}">`).join('')}</datalist></div>
      ${category === 'all' ? `<div class="field"><label for="filter-category">Catégorie</label><select id="filter-category"><option value="all">Tout</option>${Object.entries(categoryNames).map(([key, val]) => `<option value="${key}" ${state.category === key ? 'selected' : ''}>${esc(val)}</option>`).join('')}</select></div>` : ''}
      <div class="field"><label>&nbsp;</label><button class="btn secondary" data-reset>Réinitialiser</button></div></div>
    <p class="maps-discovery">Vous ne trouvez pas ce que vous cherchez ? <a class="btn secondary" href="${mapsSearchUrl(categoryFilter === 'all' ? 'all' : categoryFilter, state.city)}" target="_blank" rel="noopener noreferrer">Explorer sur Google Maps ↗</a><small>Recherche externe; les lieux trouvés ne sont pas des partenaires vérifiés To You.</small></p>
    ${matches.length ? `<div class="grid">${matches.map(listingCard).join('')}</div>` : `<div class="empty">Aucun résultat dans le catalogue To You${state.city ? ` pour ${esc(state.city)}` : ''}. Essayez une autre recherche ou ouvrez Google Maps.</div>`}</div>`;
}
function detailPage(id) {
  const item = getListing(id); if (!item) return `<div class="container"><div class="empty">Cette offre est introuvable. <button class="text-button" data-view="home">Retour à l'accueil</button></div></div>`;
  const galleryImages = [...new Set([...(Array.isArray(item.gallery_images) ? item.gallery_images : []), item.image].filter(Boolean))];
  const gallery = galleryImages.length ? `<div class="static-gallery"><img class="detail-photo" data-gallery-main src="../public${esc(galleryImages[0])}" alt="${title(item)} — photo 1 sur ${galleryImages.length}">${galleryImages.length > 1 ? `<div class="static-gallery-controls"><button class="btn secondary" data-gallery-step="-1" aria-label="Photo précédente">‹</button><span data-gallery-count>1 / ${galleryImages.length}</span><button class="btn secondary" data-gallery-step="1" aria-label="Photo suivante">›</button></div><div class="static-gallery-thumbs">${galleryImages.map((src, index) => `<button class="static-gallery-thumb${index === 0 ? ' active' : ''}" data-gallery-index="${index}" aria-label="Afficher photo ${index + 1}"><img src="../public${esc(src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>` : '';
  return `<div class="container detail"><div>${gallery}<h1>${title(item)}</h1>
    <p class="card-meta">${esc(item.city)} · ${esc(categoryNames[item.category])} · ★ ${Number(item.rating_avg || 4.7).toFixed(1)}</p>
    <p class="description">${esc(item.description || 'Découvrez cette expérience marocaine et profitez d’un moment inoubliable avec un partenaire local.')}</p>
    <h3>Votre expérience</h3><p>${(item.amenities || []).slice(0, 8).map((amenity) => `<span class="badge">${esc(amenity)}</span> `).join('')}</p>
    <p><b>Proposé par :</b> ${esc(item.partner_name || 'Partenaire local')}</p></div>
    <aside class="booking-card"><div class="price"><b>${formatPrice(item.price_mad)}</b> <small>${item.category === 'hotel' ? '/ nuit' : '/ personne'}</small></div>
      <label for="guest-name">Votre nom (démo)</label><input id="guest-name" value="${esc(state.user?.name || '')}" placeholder="Nom du voyageur">
      <label for="guest-count">Nombre de personnes / nuits</label><input id="guest-count" type="number" min="1" value="1">
      <button class="btn" data-book="${esc(item.id)}">Réserver (simulation)</button><button class="btn secondary" data-wish="${esc(item.id)}">${state.wish.includes(item.id) ? '♥ Enregistré' : '♡ Ajouter aux favoris'}</button>
      <p><small>Réservation de démonstration : aucune transaction n’est effectuée.</small></p></aside></div>`;
}
function tripsPage() {
  const rows = state.bookings.map((booking) => ({ booking, item: getListing(booking.listingId) })).filter((row) => row.item);
  return `<div class="container"><div class="section-head"><div><h2>Mes voyages</h2><p>Vos réservations de démonstration enregistrées sur cet appareil.</p></div><button class="btn secondary" data-view="home">Découvrir</button></div>
    ${rows.length ? `<div>${rows.map(({ booking, item }) => `<div class="list-row"><img src="${esc(imagePath(item))}" alt=""><div class="grow"><b>${title(item)}</b><div class="card-title">${esc(item.city)} · ${esc(booking.date)}</div></div><span class="badge">${esc(booking.code)}</span></div>`).join('')}</div>` : `<div class="empty">Pas encore de réservation sur cet appareil.</div>`}</div>`;
}
function companiesPage() {
  const partners = [...new Set(LISTINGS.filter((item) => item.category === 'hotel').map((item) => item.partner_name).filter(Boolean))].slice(0, 45);
  return `<div class="container"><div class="section-head"><div><h2>Hôtels & Riads partenaires</h2><p>Établissements d’hébergement du catalogue To You.</p></div></div><div class="grid">${partners.map((partner) => {
    const item = LISTINGS.find((listing) => listing.category === 'hotel' && listing.partner_name === partner);
    return `<article class="card" data-open="${esc(item.id)}"><div class="card-image"><img src="${esc(imagePath(item))}" alt="${esc(partner)}" loading="lazy"></div><div class="card-meta"><strong>${esc(partner)}</strong></div><p class="card-title">${esc(item.city)} · Hôtel & Riad</p></article>`;
  }).join('')}</div></div>`;
}
function partnerPage() {
  const listings = state.user?.role === 'partner' ? LISTINGS.filter((item) => item.partner_name === state.user.name) : [];
  return `<div class="container"><div class="section-head"><div><h2>Espace partenaire</h2><p>Tableau de bord de démonstration — les modifications ne sont pas synchronisées avec d'autres appareils.</p></div><button class="btn" data-login="partner">${state.user?.role === 'partner' ? 'Changer de compte' : 'Connexion partenaire'}</button></div>
    <div class="portal"><div class="tabs"><button class="active">Mes offres (${listings.length})</button><button data-view="trips">Réservations locales (${state.bookings.length})</button></div>${listings.length ? listings.map((item) => `<div class="list-row"><img src="${esc(imagePath(item))}" alt=""><div class="grow"><b>${title(item)}</b><div class="card-title">${esc(item.city)} · ${formatPrice(item.price_mad)}</div></div><span class="badge">Démo</span></div>`).join('') : `<div class="empty">Connecte-toi avec le compte démo partenaire pour voir un aperçu de l’espace.</div>`}</div></div>`;
}
function adminPage() {
  return `<div class="container"><div class="section-head"><div><h2>Administration</h2><p>Vue de démonstration des statistiques du catalogue.</p></div><button class="btn" data-login="admin">${state.user?.role === 'admin' ? 'Changer de compte' : 'Connexion admin'}</button></div>
    <div class="grid"><div class="portal"><h3>${LISTINGS.length}</h3><p>Offres au catalogue</p></div><div class="portal"><h3>${cities.length}</h3><p>Villes</p></div><div class="portal"><h3>${state.bookings.length}</h3><p>Réservations locales</p></div><div class="portal"><h3>${new Set(LISTINGS.map((item) => item.partner_name)).size}</h3><p>Partenaires référencés</p></div></div>
    <section class="section"><h2>Offres récentes</h2><div class="portal">${LISTINGS.slice(0, 8).map((item) => `<div class="list-row"><img src="${esc(imagePath(item))}" alt=""><div class="grow"><b>${title(item)}</b><div class="card-title">${esc(item.city)} · ${esc(categoryNames[item.category])}</div></div><span class="badge">${formatPrice(item.price_mad)}</span></div>`).join('')}</div></section></div>`;
}
function wishlistPage() {
  const saved = state.wish.map(getListing).filter(Boolean);
  return `<div class="container"><div class="section-head"><div><h2>Mes favoris</h2><p>Enregistrés uniquement dans ce navigateur.</p></div></div>${saved.length ? `<div class="grid">${saved.map(listingCard).join('')}</div>` : `<div class="empty">Aucun favori pour le moment.</div>`}</div>`;
}
function render() {
  const route = location.hash.slice(1);
  const detailMatch = route.match(/^listing\/(.+)$/);
  if (detailMatch) app.innerHTML = detailPage(decodeURIComponent(detailMatch[1]));
  else if (state.view === 'home' && (!route || route === 'home')) app.innerHTML = homePage();
  else if (['hotel', 'activity', 'cafe'].includes(state.view)) app.innerHTML = catalogPage(state.view);
  else if (state.view === 'all') app.innerHTML = catalogPage('all');
  else if (state.view === 'trips') app.innerHTML = tripsPage();
  else if (state.view === 'partner') app.innerHTML = partnerPage();
  else if (state.view === 'admin') app.innerHTML = adminPage();
  else if (state.view === 'wishlist') app.innerHTML = wishlistPage();
  else app.innerHTML = homePage();
  if (detailMatch) wireStaticGallery(decodeURIComponent(detailMatch[1]));
  document.body.classList.toggle('home-view', state.view === 'home' && !detailMatch);
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
  $('#account-button').textContent = state.user ? state.user.name : 'Connexion';
}
function wireStaticGallery(id) {
  const item = getListing(id);
  const images = [...new Set([...(Array.isArray(item?.gallery_images) ? item.gallery_images : []), item?.image].filter(Boolean))];
  if (images.length < 2) return;
  let current = 0;
  const show = (index) => {
    current = (index + images.length) % images.length;
    const main = $('[data-gallery-main]');
    main.src = `../public${images[current]}`;
    main.alt = `${title(item)} — photo ${current + 1} sur ${images.length}`;
    $('[data-gallery-count]').textContent = `${current + 1} / ${images.length}`;
    document.querySelectorAll('[data-gallery-index]').forEach((button, i) => button.classList.toggle('active', i === current));
  };
  document.querySelectorAll('[data-gallery-step]').forEach((button) => button.addEventListener('click', () => show(current + Number(button.dataset.galleryStep))));
  document.querySelectorAll('[data-gallery-index]').forEach((button) => button.addEventListener('click', () => show(Number(button.dataset.galleryIndex))));
}

function showLogin(role = 'tourist') {
  const labels = { tourist: 'Voyageur', partner: 'Partenaire', admin: 'Administrateur' };
  dialog.innerHTML = `<form method="dialog" class="modal-content" id="login-form"><button class="modal-close" value="cancel" aria-label="Fermer">×</button><h2>Bienvenue sur to you</h2><p>Connexion de démonstration, sans compte en ligne.</p>
    <div class="field"><label for="demo-name">Nom</label><input id="demo-name" required value="${role === 'partner' ? 'Riad Kniza' : role === 'admin' ? 'Admin Démo' : ''}" placeholder="Votre nom"></div>
    <div class="field"><label for="demo-role">Profil</label><select id="demo-role">${Object.entries(labels).map(([key, name]) => `<option value="${key}" ${key === role ? 'selected' : ''}>${name}</option>`).join('')}</select></div>
    <button class="btn" type="submit">Continuer</button><p><small>Ce profil est fictif et stocké seulement dans ce navigateur.</small></p></form>`;
  dialog.showModal();
}
function book(id) {
  const item = getListing(id); if (!item) return;
  const person = $('#guest-name')?.value.trim() || state.user?.name || 'Voyageur';
  const count = Math.max(1, Number($('#guest-count')?.value || 1));
  const booking = { id: crypto.randomUUID?.() || String(Date.now()), listingId: id, name: person, count, date: new Date().toLocaleDateString('fr-FR'), code: `TY-${Math.random().toString(36).slice(2, 8).toUpperCase()}` };
  state.bookings.unshift(booking); saveStore('ty-bookings', state.bookings); toast(`Réservation démo créée · ${booking.code}`); setView('trips');
}
function toggleWish(id) {
  state.wish = state.wish.includes(id) ? state.wish.filter((saved) => saved !== id) : [...state.wish, id];
  saveStore('ty-wish', state.wish); toast(state.wish.includes(id) ? 'Ajouté aux favoris' : 'Retiré des favoris'); render();
}

// Actions globales : navigation, recherche, favoris, compte et réservations.
document.addEventListener('click', (event) => {
  const viewButton = event.target.closest('[data-view]'); if (viewButton) { setView(viewButton.dataset.view); return; }
  const card = event.target.closest('[data-open]'); if (card && !event.target.closest('[data-wish]')) { location.hash = `listing/${encodeURIComponent(card.dataset.open)}`; return; }
  const wish = event.target.closest('[data-wish]'); if (wish) { event.preventDefault(); event.stopPropagation(); toggleWish(wish.dataset.wish); return; }
  const booking = event.target.closest('[data-book]'); if (booking) { book(booking.dataset.book); return; }
  const city = event.target.closest('[data-city]'); if (city) { state.city = city.dataset.city; state.view = 'all'; render(); return; }
  if (event.target.closest('[data-reset]')) { state.query = ''; state.city = ''; state.category = 'all'; render(); return; }
  const login = event.target.closest('[data-login]'); if (login) { showLogin(login.dataset.login); return; }
  if (event.target.id === 'account-button') { state.user ? (localStorage.removeItem('ty-user'), state.user = null, render(), toast('Session locale fermée')) : showLogin(); }
});
document.addEventListener('submit', (event) => {
  if (event.target.id === 'search-form') {
    event.preventDefault(); state.city = $('#search-city').value.trim(); state.date = $('#search-date').value; state.guests = $('#search-guests').value; state.view = 'all'; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  if (event.target.id === 'login-form') {
    event.preventDefault(); state.user = { name: $('#demo-name').value.trim(), role: $('#demo-role').value }; saveStore('ty-user', state.user); dialog.close(); render(); toast('Profil de démonstration activé');
  }
});
document.addEventListener('input', (event) => {
  if (event.target.id === 'filter-search') { state.query = event.target.value; const y = window.scrollY; render(); $('#filter-search')?.focus(); $('#filter-search')?.setSelectionRange(state.query.length, state.query.length); window.scrollTo(0, y); }
});
document.addEventListener('change', (event) => {
  if (event.target.id === 'filter-city') { state.city = event.target.value; render(); }
  if (event.target.id === 'filter-category') { state.category = event.target.value; render(); }
  if (event.target.id === 'language') { state.language = event.target.value; localStorage.setItem('ty-language', state.language); render(); }
});
$('#language').value = state.language;
window.addEventListener('hashchange', () => {
  const route = location.hash.slice(1);
  if (route.startsWith('listing/')) { render(); return; }
  if (['home', 'hotel', 'activity', 'cafe', 'companies', 'trips', 'partner', 'admin', 'wishlist', 'all'].includes(route)) { state.view = route; render(); }
});

render();
