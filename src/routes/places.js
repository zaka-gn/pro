import express from 'express';
import config from '../config.js';

const router = express.Router();
const CATEGORY_QUERY = {
  hotel: { text: 'hotels and riads', types: ['lodging'] },
  cafe: { text: 'cafes and restaurants', types: ['cafe', 'restaurant'] },
  activity: { text: 'tourist attractions and activities', types: [] }
};

router.get('/places/search', async (req, res) => {
  const city = String(req.query.city || '').trim().slice(0, 100);
  const category = String(req.query.category || '');
  const definition = CATEGORY_QUERY[category];
  if (!city || !definition) return res.status(400).json({ error: 'Choisissez une ville et une catégorie valides.' });
  if (!config.googlePlacesApiKey) {
    return res.status(503).json({ error: 'La recherche Google Places n’est pas configurée. Ajoutez GOOGLE_PLACES_API_KEY dans .env.' });
  }

  const search = async (type) => {
    const body = {
      textQuery: `${definition.text} in ${city}, Morocco`,
      pageSize: 20,
      languageCode: 'fr',
      regionCode: 'MA'
    };
    if (type) { body.includedType = type; body.strictTypeFiltering = true; }
    const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': config.googlePlacesApiKey,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.location,places.primaryTypeDisplayName,places.types,places.rating,places.userRatingCount,places.googleMapsUri,places.websiteUri,places.nationalPhoneNumber'
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      const status = response.status === 429 ? 429 : 502;
      const message = error.error?.message || 'Google Places n’a pas pu répondre.';
      throw Object.assign(new Error(message), { status });
    }
    return response.json();
  };

  try {
    const responses = await Promise.all(definition.types.length ? definition.types.map(search) : [search('')]);
    const seen = new Set();
    const places = responses.flatMap((result) => result.places || []).filter((place) => {
      if (seen.has(place.id)) return false;
      seen.add(place.id);
      return true;
    }).slice(0, 40).map((place) => ({
      id: place.id,
      name: place.displayName?.text || 'Lieu sans nom',
      address: place.formattedAddress || '',
      type: place.primaryTypeDisplayName?.text || '',
      rating: place.rating || null,
      ratingCount: place.userRatingCount || 0,
      mapUrl: place.googleMapsUri || '',
      website: place.websiteUri || '',
      phone: place.nationalPhoneNumber || ''
    }));
    res.set('Cache-Control', 'no-store');
    res.json({ places, source: 'Google Maps', category, city, count: places.length });
  } catch (error) {
    console.error('[Google Places]', error.message);
    res.status(error.status || 502).json({ error: error.message || 'Impossible de chercher dans Google Places.' });
  }
});

export default router;
