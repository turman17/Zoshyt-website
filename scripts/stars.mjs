// Saves the number of GitHub stars for the build: node scripts/stars.mjs [file]
// 0, an error or no answer means no number; the build goes on either way.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { REPO_API_PATH } from '../app/site.ts';

const file = process.argv[2] ?? '.generated/stars.json';
const { GITHUB_API_URL = 'https://api.github.com', GITHUB_TOKEN, STARS_TIMEOUT_MS = '5000' } = process.env;

let stars = null;
try {
  const res = await fetch(GITHUB_API_URL + REPO_API_PATH, {
    headers: { accept: 'application/vnd.github+json', ...(GITHUB_TOKEN && { authorization: `Bearer ${GITHUB_TOKEN}` }) },
    signal: AbortSignal.timeout(Number(STARS_TIMEOUT_MS)),
  });
  if (!res.ok) throw new Error(`status ${res.status}`);
  stars = (await res.json()).stargazers_count || null;
} catch (error) {
  console.warn(`stars: no number (${error.message})`);
}
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, JSON.stringify({ stars }));
console.log(`stars: ${stars ?? 'none'}`);
