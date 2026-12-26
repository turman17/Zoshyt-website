import { defineConfig, devices } from '@playwright/test';
import { BASE_PATH } from './app/site';

// Tests the built out/ (`npm run build` first), served like GitHub Pages does. PORT picks the port, so that
// worktrees do not collide. Locally the installed Chrome, in CI Playwright's Chromium.
const PORT = Number(process.env.PORT ?? 3005);
const baseURL = `http://localhost:${PORT}${BASE_PATH}/`;

export default defineConfig({
  testDir: './tests',
  reporter: process.env.CI ? 'list' : 'dot',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: { ...devices['Desktop Chrome'], baseURL, channel: process.env.CI ? undefined : 'chrome' },
  webServer: { command: `node scripts/serve-out.mjs ${PORT}`, url: baseURL, reuseExistingServer: false },
});
