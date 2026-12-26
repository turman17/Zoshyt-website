import { execFile } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer, type RequestListener } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { expect, test } from '@playwright/test';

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
