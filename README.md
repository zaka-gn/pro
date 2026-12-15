# to you — Guide du projet

Plateforme web de découverte et réservation d'expériences au Maroc. L'interface est en **HTML, CSS et JavaScript natif**; le serveur est également en JavaScript avec Node.js/Express. Les fichiers JSON contiennent les données de démonstration.

## Démarrer sur son ordinateur

Prérequis : Node.js 18 ou plus récent.

```bash
npm install
npm start
```

Ouvrir ensuite <http://localhost:3000>. Garder le terminal ouvert pendant l'utilisation; `Ctrl+C` arrête le serveur. Pour redémarrer plus tard, rouvrir un terminal dans le dossier du projet et lancer `npm start`.

## Organisation des fichiers

```text
public/                 Pages HTML, styles CSS, JavaScript du navigateur et images
  css/theme.css         Variables visuelles, layout et responsive
  css/components.css    Styles des composants
  js/                   Modules front-end (navigation, listings, réservations, portails)
src/                    Serveur JavaScript Node.js + API Express
  routes/               Routes API (auth, listings, bookings, partenaires, etc.)
  ai/                   Assistant conversationnel (mode hors-ligne, LLM optionnel)
  data/seed.json        Données initiales
  data/db.json          Données persistantes locales
```

**Langages du produit :** HTML, CSS et JavaScript. Node.js exécute le JavaScript du serveur. JSON est le format de stockage des données, pas un langage de programmation. Aucun framework front-end n'est nécessaire.

## Fonctionnalités

- Portail visiteur : catalogue d'hôtels/riads, cafés/restaurants et activités, recherche et filtres, détails, favoris, réservations, billets QR et avis.
- Portail partenaire : gestion des offres, réservations et check-in.
- Portail administrateur : validation des partenaires et gestion des paramètres.
- Interface multilingue (français, anglais, arabe et espagnol) et multi-devise.
- PWA et assistant conversationnel. Le chatbot flottant est actuellement désactivé dans `public/js/app.js`; le code reste présent pour le réactiver.
- Les cartes ont été retirées de l'interface.

## Données et limites

Le prototype utilise des fichiers JSON locaux; il ne nécessite pas de service de base de données externe. `seed.json` est la source de départ; `db.json` est utilisé et mis à jour par l'application. Pour recommencer avec les données initiales, arrêter le serveur, sauvegarder puis supprimer `src/data/db.json`; le serveur le recréera depuis `seed.json` au prochain démarrage.

L'authentification est une simulation de démonstration. Ne pas exposer ce prototype publiquement avec des données personnelles ou des paiements réels sans ajouter une authentification et des protections de production.

## Tests

```bash
node smoke_test.mjs
```

Le script vérifie que les modules front-end se chargent dans son environnement de test simulé.

## GitHub Pages et découverte en direct

La page GitHub Pages de ce dépôt est statique : elle ne peut pas exécuter Express ni protéger une clé secrète. La racine redirige donc vers `static-only/`, une édition navigateur autonome avec le catalogue local, catégories séparées, favoris et réservations de démonstration conservés dans le navigateur. Dans chaque catégorie, le bouton Google Maps ouvre une recherche externe pour la ville saisie; ces résultats ne sont pas des partenaires To You vérifiés.

Pour la version complète avec serveur, lancer Node.js avec `npm install` puis `npm start`. Celle-ci inclut une recherche en direct Google Places via le serveur; elle est optionnelle et nécessite Google Places API (New), facturation et une clé restreinte configurée côté serveur dans `.env` sous `GOOGLE_PLACES_API_KEY`. Ne jamais placer cette clé dans le code navigateur ou dans GitHub. Les résultats Google sont limités par requête, ne sont pas enregistrés dans le catalogue, et ne forment pas un inventaire exhaustif du Maroc.

## IA facultative

Sans configuration, le serveur fonctionne avec son moteur hors-ligne. Pour configurer un fournisseur compatible, copier `.env.example` vers `.env`, puis renseigner les variables nécessaires. Ne jamais publier `.env` ni une clé API.

## Édition statique (HTML/CSS/JavaScript seulement)

Le dossier `static-only/` est une version distincte sans Node.js, npm, API ni serveur :
- Ouvrir `static-only/index.html` directement dans le navigateur.
- Le catalogue de 131 offres est embarqué dans `static-only/data.js`.
- Recherche, catégories, villes, favoris, connexion démo et réservations simulées sont gérés côté navigateur.
- Favoris, profil et réservations sont conservés seulement dans le `localStorage` de ce navigateur/PC. Ils ne sont ni partagés entre personnes ni synchronisés.
- La connexion est fictive; aucune réservation ou paiement n'est envoyé à un établissement.

Cette édition statique ne remplace pas le serveur complet à la racine : elle sert quand on veut uniquement les fichiers HTML, CSS et JavaScript.

### Deuxième design statique

`static-alt/` est une variante visuelle éditoriale (même mauve), indépendante et ouvrable par double-clic sur `static-alt/index.html`. Elle reprend les mêmes données et interactions navigateur/localStorage que `static-only/`.
