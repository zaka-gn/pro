import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const config = {
  port: Number(process.env.PORT || 3000),
  googlePlacesApiKey: process.env.GOOGLE_PLACES_API_KEY || '',
  rootDir: path.join(__dirname, '..'),
  dataDir: path.join(__dirname, 'data'),
  // Optional LLM for the floating AI assistant (falls back to offline engine).
  llm: {
    apiKey: process.env.OPENAI_API_KEY || '',
    baseUrl: process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1',
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini'
  },
  useLLM: Boolean(process.env.OPENAI_API_KEY)
};

export const DATA_FILE = path.join(config.dataDir, 'db.json');
export const SEED_FILE = path.join(config.dataDir, 'seed.json');

export default config;
