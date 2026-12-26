import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { getShared, getSite } from '../app/content';
import { BASE_PATH, REPO_URL } from '../app/site';

const site = getSite('en');

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the home page and a guide are readable', async ({ page }) => {
    await page.goto('');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.getByText(getShared().install[1].commands[0])).toBeVisible();
    for (const heading of [site.home.why.title, site.home.steps.title, site.home.questions.title]) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }
    await page.goto('guides/images-in-claude-code/');
    await expect(page.locator('article h2').first()).toBeVisible();
  });
});

test('an unknown address shows the 404 page', async ({ page }) => {
  expect((await page.goto('no-such-page/'))?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText(site.notFound.title);
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
});

test('the language switch leads to the same page, by keyboard', async ({ page }) => {
  await page.goto('docs/watch/');
  const menu = page.locator('details[data-menu="language"]');
  await menu.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('open', '');
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open', '');
  await expect(menu.locator('summary')).toBeFocused();
  await page.keyboard.press('Enter');
  await menu.locator('a[hreflang="ja"]').click();
  await expect(page).toHaveURL(new RegExp(`${BASE_PATH}/ja/docs/watch/$`));
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
});

test('a code block is copied, and selected when the clipboard is closed', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('docs/install/');
  const block = page.locator('[data-code]').first();
  const code = await block.locator('code').textContent();
  await block.getByRole('button').click();
  await expect(block.getByRole('button')).toHaveText(site.common.copied);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(code);

  await page.evaluate(() => (navigator.clipboard.writeText = () => Promise.reject(new Error('blocked'))));
  await expect(block.getByRole('button')).toHaveText(site.common.copy);
  await block.getByRole('button').click();
  await expect(block.getByRole('button')).toHaveText(site.common.copyFallback);
  expect(await page.evaluate(() => getSelection()?.toString().trim())).toBe(code?.trim());
});

test('the star link shows the number read at build time, or none', async ({ page }) => {
  const { stars } = JSON.parse(readFileSync('.generated/stars.json', 'utf8'));
  await page.goto('');
  const link = page.locator(`header a[href="${REPO_URL}"]`).first();
  const text = (await link.textContent())!;
  expect(text).toContain(site.nav.star);
  expect(/\d/.test(text)).toBe(stars > 0);
});
