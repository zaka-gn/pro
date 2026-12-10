// Detect the user's language from their message.
// Supported: ar (Arabic script / Darija), fr, es, de, en (default).

const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F]/;

const FRENCH_WORDS = ['je', 'le', 'la', 'les', 'un', 'une', 'est', 'vous', 'merci', 'bonjour', 'oui', 'non', 'comment', 'pour', 'avec', 'que', 'qui', 'dans', 'voir', 'ville', 'maroc'];
const SPANISH_WORDS = ['el', 'la', 'los', 'las', 'es', 'que', 'como', 'gracias', 'hola', 'si', 'no', 'muy', 'ciudad', 'marruecos', 'comer', 'donde', 'cómo', 'qué'];
const GERMAN_WORDS = ['ich', 'der', 'die', 'das', 'ist', 'und', 'ein', 'eine', 'danke', 'hallo', 'wie', 'wo', 'stadt', 'marokko', 'essen', 'bitte', 'sicher'];

export function detectLanguage(text = '') {
  const t = String(text).toLowerCase();

  if (ARABIC_RE.test(t)) return 'ar';

  const words = t.split(/[^a-zà-ÿáéíóúñüäöü]+/i).filter(Boolean);
  const wordSet = new Set(words);

  const fr = FRENCH_WORDS.filter((w) => wordSet.has(w)).length;
  const es = SPANISH_WORDS.filter((w) => wordSet.has(w)).length;
  const de = GERMAN_WORDS.filter((w) => wordSet.has(w)).length;

  // Pick the strongest signal; default to English if nothing stands out.
  if (fr >= es && fr >= de && fr > 0) return 'fr';
  if (es >= fr && es >= de && es > 0) return 'es';
  if (de > fr && de > es) return 'de';
  return 'en';
}

export const SUPPORTED = ['en', 'fr', 'es', 'ar', 'de'];
