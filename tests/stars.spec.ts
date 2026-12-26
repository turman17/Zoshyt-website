import { execFile, spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer, type RequestListener } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { expect, test, type Page } from '@playwright/test';
import { getSite } from '../app/content';
import { BASE_PATH, REPO_URL } from '../app/site';

/** Runs scripts/stars.mjs against a stand-in for GitHub's API and returns the number it saved. */
async function starsFrom(answer: RequestListener, timeout = 10_000) {
  const server = createServer(answer).listen(0);
  const dir = mkdtempSync(join(tmpdir(), 'stars-'));
  const file = join(dir, 'stars.json');
  try {
    const env = { ...process.env, GITHUB_API_URL: `http://localhost:${(server.address() as AddressInfo).port}`, STARS_TIMEOUT_MS: String(timeout) };
    await promisify(execFile)('node', ['scripts/stars.mjs', file], { env });
    return JSON.parse(readFileSync(file, 'utf8')).stars;
  } finally {
    server.closeAllConnections();
    server.close();
    rmSync(dir, { recursive: true });
  }
}

test('stars: the number of GitHub, and none for 0, an error or no answer', async () => {
  const [some, zero, limited, broken, silent] = await Promise.all([
    starsFrom((_, res) => res.end('{"stargazers_count": 1234}')),
    starsFrom((_, res) => res.end('{"stargazers_count": 0}')),
    starsFrom((_, res) => res.writeHead(403).end('{"message": "rate limit"}')),
    starsFrom((_, res) => res.end('not JSON')),
    starsFrom(() => {}, 300),
  ]);
  expect({ some, zero, limited, broken, silent }).toEqual({ some: 1234, zero: null, limited: null, broken: null, silent: null });
});

/** The text of the star links in the menu, the folded menu and the end of the home page. */
const starLinks = (page: Page) => page.locator(`:is(header, .end) a[href="${REPO_URL}"]`).allTextContents();

test('the built pages show the number that was read before the build, or none', async ({ page }) => {
  const { stars } = JSON.parse(readFileSync('.generated/stars.json', 'utf8'));
  await page.goto('');
  const text = getSite('en').nav.star + (stars ? ` ${stars.toLocaleString('en')}` : '');
  expect(await starLinks(page)).toEqual([text, text, text]);
});

test('a page takes the newer number of the server, and keeps its own if there is no answer', async ({ page }) => {
  const name = getSite('de').nav.star;
  await page.route('**/stars.json', (route) => route.fulfill({ json: { stars: 4321 } }));
  await page.goto('de/');
  await expect.poll(() => starLinks(page)).toEqual(Array(3).fill(`${name} 4.321`));

  await page.unroute('**/stars.json');
  await page.route('**/stars.json', (route) => route.fulfill({ status: 500, body: 'no' }));
  const answered = page.waitForResponse('**/stars.json');
  await page.reload();
  await answered;
  const { stars } = JSON.parse(readFileSync('.generated/stars.json', 'utf8'));
  expect(await starLinks(page)).toEqual(Array(3).fill(name + (stars ? ` ${stars.toLocaleString('de')}` : '')));
});

// The build has only one number, so these pages come from `next dev`, which reads the file on each visit
test('the star links show exactly the given number, written as the language does', async ({ page }) => {
  test.setTimeout(90_000);
  const dir = mkdtempSync(join(tmpdir(), 'stars-'));
  const file = join(dir, 'stars.json');
  const give = (stars: number | null) => writeFileSync(file, JSON.stringify({ stars }));
  give(1234);
  const port = Number(process.env.PORT ?? 3005) + 1000;
  const server = spawn('node', ['node_modules/next/dist/bin/next', 'dev', '-p', String(port)], { env: { ...process.env, STARS_FILE: file }, stdio: 'ignore' });
  try {
    const visit = async (path: string) => {
      await page.goto(`http://localhost:${port}${BASE_PATH}/${path}`, { waitUntil: 'commit' });
      await expect(page.locator('.end .star')).toBeVisible();
      return starLinks(page);
    };
    await expect(async () => expect((await page.request.get(`http://localhost:${port}${BASE_PATH}/`)).ok()).toBe(true)).toPass({ timeout: 60_000 });
    const [en, de] = [getSite('en').nav.star, getSite('de').nav.star];
    expect(await visit('')).toEqual(Array(3).fill(`${en} 1,234`));
    expect(await visit('de/')).toEqual(Array(3).fill(`${de} 1.234`));
    give(null);
    expect(await visit('')).toEqual(Array(3).fill(en));
  } finally {
    server.kill();
    rmSync(dir, { recursive: true });
  }
});
