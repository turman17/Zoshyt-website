import { expect, test, type Page } from '@playwright/test';
import { getShared, getSite } from '../app/content';
import { FILM } from '../app/site';

const { hero, steps, questions } = getSite('en').home;
const { install, plugin, agentFile, agentText } = getShared();

/** Collects the addresses of the films that the page asks for. */
function films(page: Page) {
  const urls: string[] = [];
  page.on('request', (r) => r.url().endsWith('.mp4') && urls.push(r.url()));
  return urls;
}
const paused = (page: Page) => page.locator('video').evaluate((v: HTMLVideoElement) => v.paused);
const states = (page: Page) =>
  page.evaluate(() => document.getAnimations().filter((a) => a instanceof CSSAnimation && a.animationName !== 'rise').map((a) => a.playState));

test('the film starts after the page has loaded, and Pause stops all that moves', async ({ page }) => {
  const asked = films(page);
  await page.goto('', { waitUntil: 'commit' });
  const button = page.locator('.film button');
  await expect(button).toHaveAccessibleName(hero.pause);
  await expect.poll(() => page.locator('video').evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
  expect(new Set(asked).size).toBe(1);
  expect(asked[0]).toContain(FILM.src);
  // Chrome lists a film only when its download has ended, and it can play before that
  await page.waitForFunction(() => performance.getEntriesByType('resource').some((e) => e.name.endsWith('.mp4')));
  const [loaded, film] = await page.evaluate(() => [
    performance.getEntriesByType('navigation').map((e) => (e as PerformanceNavigationTiming).loadEventStart)[0],
    performance.getEntriesByType('resource').find((e) => e.name.endsWith('.mp4'))!.startTime,
  ]);
  expect(film).toBeGreaterThanOrEqual(loaded);

  await button.click();
  await expect(button).toHaveAccessibleName(hero.play);
  expect(await paused(page)).toBe(true);
  expect(new Set(await states(page))).toEqual(new Set(['paused']));
  await button.click();
  await expect(button).toHaveAccessibleName(hero.pause);
  expect(await states(page)).toContain('running');
});

test('a phone gets the small film', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const asked = films(page);
  await page.goto('');
  await expect(page.locator('.film button')).toHaveAccessibleName(hero.pause);
  expect(asked[0]).toContain(FILM.phone.src);
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('there is only the picture, and nothing moves until Play', async ({ page }) => {
    const asked = films(page);
    await page.goto('', { waitUntil: 'networkidle' });
    await expect(page.locator('.film img')).toBeVisible();
    await expect(page.locator('.film button')).toHaveAccessibleName(hero.play);
    expect(asked).toEqual([]);
    expect(await states(page)).toEqual([]);
    await page.locator('.film button').click();
    await expect.poll(() => paused(page)).toBe(false);
  });
});

test('with data saving nothing moves until Play', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }));
  const asked = films(page);
  await page.goto('', { waitUntil: 'networkidle' });
  await expect(page.locator('.film button')).toHaveAccessibleName(hero.play);
  expect(asked).toEqual([]);
  expect(await states(page)).toEqual([]);
});

test('a browser that refuses the film still gets a switch for all that moves', async ({ page }) => {
  await page.addInitScript(() => (HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('no', 'NotAllowedError'))));
  await page.goto('', { waitUntil: 'networkidle' });
  const button = page.locator('.film button');
  await expect(button).toHaveAccessibleName(hero.play);
  expect(await states(page)).toEqual([]);
  await button.click();
  await expect(button).toHaveAccessibleName(hero.pause);
  expect(await states(page)).toContain('running');
  await button.click();
  await expect(button).toHaveAccessibleName(hero.play);
  expect(new Set(await states(page))).toEqual(new Set(['paused']));
});

test('what happens in the film can be read beside it, once', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('.film p')).toHaveText(hero.film);
  await expect(page.locator('.film img')).toHaveAttribute('alt', '');
  const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)['@graph'];
  const video = graph.find((n: { '@type': string }) => n['@type'] === 'VideoObject');
  expect(video.description).toBe(hero.film);
  expect(video.name).toBe(getSite('en').home.title);
});

test('tabs work by mouse and keyboard, and each copies its own commands', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('');
  const start = page.locator('#start li').first();
  const agent = page.locator('#start li').last();
  const clipboard = () => page.evaluate(() => navigator.clipboard.readText());
  const copy = () => start.getByRole('tabpanel').getByRole('button').click();
  const [brew, uv] = install.map(({ name }) => start.getByRole('tab', { name }));

  await expect(start.getByRole('tabpanel')).toHaveCount(1);
  await copy();
  await expect.poll(clipboard).toBe(install[0].commands.join('\n'));
  await uv.click();
  await expect(uv).toHaveAttribute('aria-selected', 'true');
  await expect(start.getByText(install[0].commands[0])).toBeHidden();
  await copy();
  await expect.poll(clipboard).toBe(install[1].commands.join('\n'));
  await uv.press('ArrowRight');
  await expect(brew).toBeFocused();
  await expect(brew).toHaveAttribute('aria-selected', 'true');
  await expect(start.getByText(install[0].commands[0])).toBeVisible();

  await agent.getByRole('tabpanel').getByRole('button').click();
  await expect.poll(clipboard).toBe(plugin.commands.join('\n'));
  await agent.getByRole('tab', { name: agentFile }).click();
  await agent.getByRole('tabpanel').getByRole('button').click();
  await expect.poll(clipboard).toBe(agentText);
});

/** All commands can be read, nothing moves, and no control is there that does nothing. */
async function worksWithoutScripts(page: Page) {
  for (const { name, commands } of [...install, plugin]) {
    await expect(page.locator('.tab-name', { hasText: name })).toBeVisible();
    for (const command of commands) await expect(page.getByText(command, { exact: true })).toBeVisible();
  }
  await expect(page.getByRole('tab')).toHaveCount(0);
  await expect(page.locator('main').getByRole('button')).toHaveCount(0);
  await expect(page.locator('.film img')).toBeVisible();
  await expect(page.locator('.film video')).toBeHidden();
  // The drawings are whole, not stuck before their first line
  await expect(page.locator('.draw').first()).toHaveCSS('opacity', '1', { timeout: 8000 });
  await expect(page.locator('.pop').first()).toHaveCSS('opacity', '1');
  expect(await states(page)).toEqual([]);
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('all commands show, nothing moves, and there are no dead buttons', async ({ page }) => {
    await page.goto('');
    await worksWithoutScripts(page);
  });
});

test('the same when the scripts do not arrive', async ({ page }) => {
  await page.route('**/*.js', (route) => route.abort());
  await page.goto('');
  await worksWithoutScripts(page);
});

for (const width of [390, 1440]) {
  test(`nothing jumps while the page loads and scrolls, ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.addInitScript(() => {
      const w = window as unknown as { cls: number };
      w.cls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries() as (PerformanceEntry & { value: number })[]) w.cls += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('');
    await expect(page.locator('.film button')).toBeVisible();
    // By script, as a wheel would count as input and hide the jumps
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 40));
      }
    });
    expect(await page.evaluate(() => (window as unknown as { cls: number }).cls)).toBeLessThan(0.05);
  });
}

for (const locale of ['de', 'uk'] as const) {
  test(`all text fits at 360 px in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(`${locale}/`);
    const { home } = getSite(locale);
    await expect(page.locator('h1')).toHaveText(home.hero.title);
    const cut = await page.evaluate(() =>
      [...document.querySelectorAll('main :is(h1, h2, h3, p, a, li, dt, dd, summary, button)')]
        .filter((e) => {
          const box = e.getBoundingClientRect();
          return box.width > 0 && !e.closest('.film, pre') && (box.left < 0 || box.right > innerWidth + 0.5 || e.scrollWidth > Math.ceil(box.width) + 1);
        })
        .map((e) => `${e.tagName} ${e.textContent}`),
    );
    expect(cut).toEqual([]);
  });
}

test('the first question is open and the panes have one description each', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('#questions details')).toHaveCount(questions.items.length);
  await expect(page.locator('#questions details[open] summary')).toHaveText(questions.items[0].q);
  await expect(page.locator('.term')).toHaveCount(3);
  for (const pane of await page.locator('.term').all()) await expect(pane).toHaveAccessibleName(/\S/);
  await expect(page.getByRole('heading', { name: steps.title })).toBeVisible();
});

test('the drawings at the end start when they come into view, and Pause shows them whole', async ({ page }) => {
  await page.goto('');
  const button = page.locator('.film button');
  await expect(button).toHaveAccessibleName(hero.pause);
  const terminal = page.locator('.terminal');
  const word = terminal.locator('text');
  await expect(word).toHaveCSS('opacity', '0');
  const state = () => terminal.locator('.draw').first().evaluate((e) => e.getAnimations()[0].playState);
  expect(await state()).toBe('paused');
  await terminal.scrollIntoViewIfNeeded();
  await expect.poll(state).toBe('running');
  await expect(word).toHaveCSS('opacity', '1', { timeout: 8000 });
  await button.click();
  // This one has never been in view
  await expect(page.locator('.coffee .draw').first()).toHaveCSS('opacity', '1');
  expect(new Set(await states(page))).toEqual(new Set(['paused']));
});

for (const width of [390, 901, 1100, 1440, 1920]) {
  test(`the drawings at the end stay off the texts and inside the page, ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const locale of ['', 'de/', 'uk/']) {
      await page.goto(locale);
      const { shown, bad } = await page.evaluate(() => {
        const visible = (selector: string) => [...document.querySelectorAll(selector)].map((e) => [e, e.getBoundingClientRect()] as const).filter(([, r]) => r.width > 0);
        const drawings = visible('.sketch-more');
        const others = [...drawings, ...visible('#questions :is(h2, details), .end-card')];
        const bad = drawings.flatMap(([e, a]) => [
          ...(a.left < 0 || a.right > innerWidth ? [`${e.classList} leaves the page`] : []),
          ...others
            .filter(([o, b]) => o !== e && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)
            .map(([o]) => `${e.classList} over ${o.tagName} ${o.classList}`),
        ]);
        return { shown: drawings.length, bad };
      });
      expect(bad, locale).toEqual([]);
      expect(shown).toBe(width === 390 ? 3 : 9);
    }
  });
}
