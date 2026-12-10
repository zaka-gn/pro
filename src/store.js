import fs from 'node:fs';
import { DATA_FILE, SEED_FILE } from './config.js';

// Simple JSON file persistence. Seeds from seed.json on first run.
let cache = null;

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function loadDB() {
  if (cache) return cache;
  try {
    if (fs.existsSync(DATA_FILE)) {
      cache = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
      return cache;
    }
  } catch (e) {
    console.warn('[store] corrupted db.json, reseeding:', e.message);
  }
  const seed = JSON.parse(fs.readFileSync(SEED_FILE, 'utf-8'));
  cache = seed;
  saveDB();
  return cache;
}

export function saveDB() {
  if (!cache) return;
  fs.writeFileSync(DATA_FILE, JSON.stringify(cache, null, 2), 'utf-8');
}

export function getCollection(name) {
  const db = loadDB();
  if (!db[name]) db[name] = [];
  return db[name];
}

export function insert(name, item) {
  const col = getCollection(name);
  col.push(item);
  saveDB();
  return item;
}

export function update(name, id, patch) {
  const col = getCollection(name);
  const idx = col.findIndex((x) => x.id === id);
  if (idx === -1) return null;
  col[idx] = { ...col[idx], ...patch };
  saveDB();
  return col[idx];
}

export function findById(name, id) {
  return getCollection(name).find((x) => x.id === id) || null;
}

export { deepClone };
