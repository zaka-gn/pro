# 🇲🇦 to you — Écosystème touristique intelligent au Maroc

Plateforme web qui connecte les **touristes (soya7)** avec des **partenaires locaux vérifiés**
(Hôtels & Riads, Activités, Cafés & Restos). Conçue selon le *Daftar Ta7amolat* :
header moderne, 3 portails (Touriste / Partenaire / Super Admin), multi-langue + multi-devise,
carte interactive, réservation avec billet **QR hors-ligne (PWA)**, avis vérifiés, et un
**assistant IA** conversationnel.

> Le nom **“to you”** résume la promesse : tout est pensé *pour vous*, le voyageur.

---

## ✨ Fonctionnalités (Cahier des Charges couvert)

**Design system** — 90 % blanc, 5 % mauve (`#7C3AED`), 5 % noir, avec **RTL automatique** en arabe.

**Portail Touriste**
- 🔎 Recherche & filtres (ville, catégorie, budget max, mot-clé) sur 3 catégories.
- 🗺️ Carte interactive style Airbnb (liste à gauche + carte à droite, *price pins*).
- 🎫 Réservation instantanée → code unique `TY-XXXXXX` + **QR Code** généré.
- 📴 **Mode hors-ligne (PWA)** : billets QR, wishlist et itinéraire sauvegardés localement.
- ❤️ Wishlist & planificateur d’itinéraire (jour par jour).
- 💬 Messagerie directe avec le partenaire.
- ✅ Avis vérifiés **uniquement après check-in** validé par le partenaire.
- 🤖 Assistant IA flottant (chatbot) — détecte la langue et répond dans 5 langues.

**Portail Partenaire (dashboard)**
- Gestion des offres (création → en attente de validation admin).
- Scanner / saisir le code billet pour **valider le check-in**.
- Messagerie client + statistiques (offres, réservations, revenus, commission 12 %).

**Portail Super Admin**
- File d’attente de **validation manuelle des partenaires**.
- Modèle hybride : abonnement (hôtels/riads/cafés) + commission (activités).
- **Feature toggles** (Points de fidélité & Codes promo — **OFF par défaut**).
- Analytics globaux (ventes, commissions, villes les plus demandées).

**Internationalisation & Devises**
- Langues : 🇫🇷 FR · 🇬🇧 EN · 🇪🇸 ES · 🇲🇦 AR (RTL). Détectée à l’inscription, changeable à tout moment.
- Devises : MAD / EUR / USD / GBP, conversion en temps réel.

---

## 🚀 Démarrage

```bash
npm install
npm start
```

Ouvrez **http://localhost:3000** 🎉

### Comptes de démonstration
Sur `/login.html`, utilisez un bouton *démo* (ou connectez-vous avec) :
- **Touriste** : `salma@tourist.ma`
- **Partenaire** : `ahmed@riadkniza.ma`
- **Admin** : `admin@toyou.ma`

### Activer l’IA générative (optionnel)
```bash
cp .env.example .env   # renseignez OPENAI_API_KEY (+ OPENAI_BASE_URL / OPENAI_MODEL)
npm start
```
Sans clé, l’assistant utilise le **moteur hors-ligne** intégré (base de connaissances Maroc).
Si l’appel LLM échoue, il retombe automatiquement sur le moteur hors-ligne.

---

## 🧩 Architecture

```
public/                      # Frontend (HTML sémantique + CSS modulaire + JS Vanilla + PWA)
  index.html hotels.html activities.html cafes.html
  listing.html chat.html trips.html partner.html admin.html login.html
  css/theme.css  css/components.css
  js/ i18n · currency · store · map · ui · app · chatbot
      home · listings · listing · trips · chat · partner · admin · login
  manifest.json  sw.js  icon.svg
src/
  server.js                 # Express + static + routes
  config.js  store.js  util.js
  routes/
    auth.js                 # login démo (x-user-id)
    listings.js             # catalogue + /mine (partenaire)
    bookings.js             # création + QR + check-in
    messages.js             # messagerie
    reviews.js              # avis vérifiés (gated par check-in)
    partners.js             # inscription + validation admin + stats
    settings.js             # feature toggles + analytics
    chat.js                 # assistant IA (/api/chat)
  ai/                       # moteur IA (fallback offline + LLM optionnel)
  data/seed.json            # données de démo (users, partners, listings…)
```

**Stockage** : JSON sur disque (`src/data/db.json`, généré depuis `seed.json`, gitignoré).
Aucune base de données externe — le prototype tourne immédiatement.

**Modèle de données** : `Users`, `Partners`, `Listings`, `Bookings`, `Messages`,
`Reviews`, `System_Settings` (features toggles) — conforme au cahier des charges.

**Sécurité (prototype)** : l’auth est simulée via un en-tête `x-user-id` (pas de vrai JWT).
À ne pas déployer en production sans une vraie couche d’auth.

---

## 📡 API principales

| Méthode | Route | Rôle |
| --- | --- | --- |
| POST | `/api/auth/login` | connexion démo par email |
| GET | `/api/listings?category=&city=&maxPrice=&q=` | catalogue |
| GET/POST/PUT | `/api/listings` , `/api/listings/mine` | offres (partenaire) |
| POST | `/api/bookings` | réservation → QR |
| POST | `/api/bookings/checkin` | validation check-in (partenaire) |
| GET/POST | `/api/messages` | messagerie |
| POST | `/api/reviews` | avis (après check-in) |
| GET/POST/PUT | `/api/partners` , `/api/partners/:id/status` | partenaires + validation |
| GET/PUT | `/api/settings/:key` , `/api/settings/analytics` | toggles + analytics |
| POST | `/api/chat` | assistant IA |

---

## ➕ Pistes d’extension
- Paiement réel (Stripe) à la place de la réservation mock.
- Auth JWT + rôles serveur.
- Database (Postgres/SQLite) à la place du JSON.
- Carte Leaflet + tuiles vectorielles (hors-ligne via tuiles pré-cacheés dans le SW).
- Notifications push (réservation confirmée, message reçu).

## 📄 Licence
MIT — projet de démonstration.
