import { expect, test, type Page } from '@playwright/test';
import { getSite } from '../app/content';
import { LOCALES } from '../app/i18n/locales';
import { BASE_PATH } from '../app/site';

const site = getSite('en');
const PHONE = { width: 360, height: 740 };
const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

test.describe('phone without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: PHONE });
  test('the menu opens by keyboard and leads to the docs', async ({ page }) => {
    await page.goto('');
    const menu = page.locator('details[data-menu="site"]');
    await expect(menu.getByRole('link', { name: site.nav.docs, exact: true })).toBeHidden();
    await menu.locator('summary').focus();
    await page.keyboard.press('Enter');
    await menu.getByRole('link', { name: site.nav.docs, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${BASE_PATH}/docs/install/$`));
  });

  test('the open menu does not cover the part of the page it leads to', async ({ page }) => {
    await page.goto('');
    const menu = page.locator('details[data-menu="site"]');
    await menu.locator('summary').click();
    await menu.getByRole('link', { name: site.nav.how }).click();
    await expect(page.locator('#how-it-works')).toBeInViewport();
    await expect(menu.locator('nav')).not.toBeInViewport();
  });
});

test('the menu bar stays on the screen while the page scrolls', async ({ page }) => {
  await page.goto('');
  await page.evaluate(() => scrollTo({ top: 2000, behavior: 'instant' }));
  await expect(page.locator('.site-nav')).toBeInViewport();
});

test('the phone menu closes after a link to a part of the same page', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto('');
  const menu = page.locator('details[data-menu="site"]');
  await menu.locator('summary').click();
  await menu.getByRole('link', { name: site.nav.how }).click();
  await expect(menu).not.toHaveAttribute('open', '');
});

for (const locale of LOCALES) {
  test(`both menus stay inside the screen: ${locale}`, async ({ page }) => {
    for (const width of [360, 701, 1001]) {
      await page.setViewportSize({ width, height: 740 });
      await page.goto(locale === 'en' ? 'docs/watch/' : `${locale}/docs/watch/`);
      expect(await overflow(page), `menu bar at ${width}`).toBeLessThanOrEqual(0);
      for (const name of ['language', 'site']) {
        const menu = page.locator(`details[data-menu="${name}"]`);
        if (!(await menu.isVisible())) continue;
        await menu.locator('summary').click();
        const box = (await menu.locator('ul').boundingBox())!;
        expect(box.x, `${name} at ${width}`).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width, `${name} at ${width}`).toBeLessThanOrEqual(width);
        await page.keyboard.press('Escape');
      }
    }
  });
}

test('the skip link appears on focus and leads to the content', async ({ page }) => {
  await page.goto('docs/install/');
  const skip = page.getByRole('link', { name: site.nav.skip });
  await expect(skip).not.toBeInViewport();
  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

for (const [path, script] of [['', 'latin'], ['uk/docs/install/', 'cyrillic']]) {
  test(`fonts of /${path} are preloaded and used`, async ({ page }) => {
    await page.goto(path);
    const preloads = await page.locator('link[rel="preload"][as="font"]').evaluateAll((l) => l.map((e) => e.getAttribute('href')));
    expect(preloads).toEqual(['onest', 'serif'].map((f) => `${BASE_PATH}/fonts/${f}-${script}.woff2`));
    const loaded = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replaceAll('"', ''));
    });
    expect(loaded).toEqual(expect.arrayContaining(['Onest', 'Source Serif 4', 'JetBrains Mono']));
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`text has AA contrast: ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('docs/install/');
    const low = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('i'));
      const light = (token: string) => {
        probe.style.color = `var(--${token})`;
        const [r, g, b] = getComputedStyle(probe).color.match(/[\d.]+/g)!.map((v) => {
          const c = Number(v) / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const out: string[] = [];
      const check = (where: string, grounds: string[]) => {
        for (const text of ['ink', 'body', 'soft', 'burnt']) {
          for (const ground of grounds) {
            const [a, b] = [light(text), light(ground)].sort((x, y) => y - x);
            const ratio = (a + 0.05) / (b + 0.05);
            if (ratio < 4.5) out.push(`${where}: ${text} on ${ground} ${ratio.toFixed(2)}`);
          }
        }
      };
      check('page', ['paper', 'card']);
      probe.className = 'cream'; // stays light in both themes
      check('cream', ['cream', 'paper', 'card']);
      return out;
    });
    expect(low).toEqual([]);
  });
}

test('a wide table scrolls inside its box on phones', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto('docs/install/');
  const table = page.locator('[data-table]').first();
  expect(await table.evaluate((t) => t.scrollWidth - t.clientWidth)).toBeGreaterThan(0);
  expect(await overflow(page)).toBeLessThanOrEqual(0);
});

test('docs end with the previous and next page, guides with three others', async ({ page }) => {
  await page.goto('docs/watch/');
  await expect(page.locator('.pager a')).toHaveText([site.labels['docs/install/'], site.labels['docs/notebook/']]);
  await page.goto('articles/follow-what-your-coding-agent-does/');
  const related = page.locator('.related a');
  await expect(related).toHaveCount(3);
  await expect(related.first()).toHaveAttribute('href', `${BASE_PATH}/guides/images-in-claude-code/`);
});
