import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test as base, type Page as Tab } from '@playwright/test';
import { getArticle, getSite, inlineText } from '../app/content';
import { imageUrls } from '../app/content/images';
import { markdownPath, pageName } from '../app/content/pages';
import { languageAlternates, localeUrl } from '../app/i18n/locales';
import { BASE_PATH, SITE_URL } from '../app/site';
import { OUT, SCHEMA_TYPES, SITE_PAGES, readOut } from './helpers';

// One tab per worker, not a new one for each of the 117 pages: these tests only read, and a new tab costs most of the time
const test = base.extend<object, { tab: Tab }>({
  tab: [
    async ({ browser }, use) => {
      const tab = await browser.newPage({ viewport: { width: 360, height: 800 } });
      await use(tab);
      await tab.close();
    },
    { scope: 'worker' },
  ],
});

/** The file in out/ that a site path is served from. */
const outFile = (path: string) => {
  const file = decodeURIComponent(path.slice(BASE_PATH.length + 1));
  return file === '' || file.endsWith('/') ? `${file}index.html` : file;
};
const idsOf = new Map<string, Set<string>>();
function hasId(file: string, id: string) {
  if (!idsOf.has(file)) idsOf.set(file, new Set([...readOut(file).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idsOf.get(file)!.has(id);
}

for (const { page: p, locale, rel } of SITE_PAGES) {
  // One visit per page, at the narrowest width: what needs a browser and what does not are checked together
  test(`/${rel}`, async ({ tab: page, baseURL }) => {
    page.removeAllListeners();
    const outside: string[] = [];
    const problems: string[] = [];
    page.on('request', (r) => {
      if (!r.url().startsWith(baseURL!) && !/^(data|blob):/.test(r.url())) outside.push(r.url());
    });
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));

    expect((await page.goto(baseURL + rel))?.status()).toBe(200);
    const seen = await page.evaluate(() => {
      const attrs = (selector: string, ...names: string[]) =>
        [...document.querySelectorAll(selector)].map((e) => names.map((n) => e.getAttribute(n)));
      const content = (selector: string) => document.querySelector(selector)?.getAttribute('content') ?? '';
      return {
        lang: document.documentElement.lang,
        h1: [...document.querySelectorAll('h1')].map((h) => h.textContent),
        title: document.title,
        description: content('meta[name="description"]'),
        canonical: attrs('link[rel="canonical"]', 'href').flat(),
        hreflang: attrs('link[rel="alternate"][hreflang]', 'hreflang', 'href'),
        markdown: attrs('link[rel="alternate"][type="text/markdown"]', 'href').flat(),
        ogImage: content('meta[property="og:image"]'),
        twitter: content('meta[name="twitter:card"]'),
        jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent ?? ''),
        hrefs: attrs('a[href]', 'href').flat() as string[],
        images: attrs('img, video', 'src', 'alt', 'width', 'height', 'aria-label'),
        figures: [...document.querySelectorAll('figure')].map((f) => ({
          src: f.querySelector('img')?.src,
          alt: f.querySelector('img')?.alt.trim(),
          caption: f.querySelector('figcaption')?.textContent?.trim(),
          width: f.getBoundingClientRect().right,
        })),
        overflow: document.documentElement.scrollWidth - innerWidth,
        text: (document.querySelector('main')?.textContent ?? '').replace(/\s+/g, ' '),
      };
    });

    expect(outside, 'requests to other hosts').toEqual([]);
    expect(problems, 'errors').toEqual([]);
    expect(seen.overflow, 'overflow at 360 px').toBeLessThanOrEqual(0);

    expect(seen.lang).toBe(locale);
    expect(seen.h1).toHaveLength(1);
    // Chinese, Japanese and Korean say the same in fewer characters
    const cjk = ['ja', 'ko', 'zh-CN'].includes(locale);
    expect(seen.title.length, seen.title).toBeGreaterThanOrEqual(cjk ? 5 : 10);
    expect(seen.title.length, seen.title).toBeLessThanOrEqual(60);
    expect(seen.description.length, seen.description).toBeGreaterThanOrEqual(cjk ? 25 : 50);
    expect(seen.description.length, seen.description).toBeLessThanOrEqual(155);
    expect(seen.canonical).toEqual([localeUrl(locale, p.path)]);
    expect(Object.fromEntries(seen.hreflang)).toEqual(languageAlternates(p.path));
    expect(seen.markdown).toEqual([localeUrl(locale, markdownPath(p.path))]);
    expect(existsSync(join(OUT, seen.markdown[0]!.slice(SITE_URL.length)))).toBe(true);
    expect(seen.ogImage).toBe(`${SITE_URL}og/${locale}/${pageName(p.path)}.jpg`);
    expect(existsSync(join(OUT, seen.ogImage.slice(SITE_URL.length))), seen.ogImage).toBe(true);
    expect(seen.twitter).toBe('summary_large_image');

    const nodes = seen.jsonLd.flatMap((raw) => JSON.parse(raw)['@graph']);
    expect(nodes.map((n) => n['@type']).sort()).toEqual([...SCHEMA_TYPES[p.kind]].sort());
    const faq = nodes.find((n) => n['@type'] === 'FAQPage');
    for (const q of faq?.mainEntity ?? []) {
      for (const text of [q.name, q.acceptedAnswer.text]) expect(seen.text, 'FAQPage text is on the page').toContain(text.replace(/\s+/g, ' '));
    }

    for (const href of new Set(seen.hrefs)) {
      if (/^(https:|mailto:)/.test(href)) continue;
      const [path, id] = href.startsWith('#') ? [`${BASE_PATH}/${rel}`, href.slice(1)] : href.split('#');
      expect(path.startsWith(`${BASE_PATH}/`), `link ${href} has the base path`).toBe(true);
      expect(existsSync(join(OUT, outFile(path))), `link ${href}`).toBe(true);
      if (id) expect(hasId(outFile(path), decodeURIComponent(id)), `target of ${href}`).toBe(true);
    }
    const article = p.kind === 'home' ? null : getArticle(locale, p);
    const pictures = article ? imageUrls(article) : [];
    expect(seen.figures.map((f) => f.src && SITE_URL + f.src.slice(baseURL!.length))).toEqual(pictures);
    for (const f of seen.figures) {
      expect(f.alt, `text for ${f.src}`).toBeTruthy();
      expect(f.caption, `caption of ${f.src}`).toBeTruthy();
      expect(f.width, `${f.src} fits`).toBeLessThanOrEqual(360);
    }
    const tech = nodes.find((n) => n['@type'] === 'TechArticle');
    if (tech) expect(tech.image).toEqual([seen.ogImage, ...pictures.slice(0, 1)]);

    for (const [src, alt, width, height, label] of seen.images) {
      expect(alt ?? label, `text for ${src}`).not.toBeNull();
      expect(width && height, `size of ${src}`).toBeTruthy();
    }

    // The file as it is served, before any script runs, holds the whole text
    const raw = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return (doc.querySelector('main')?.textContent ?? '').replace(/\s+/g, ' ');
    }, readOut(`${rel}index.html`));
    const expected =
      p.kind === 'home'
        ? getSite(locale).home.questions.items.flatMap((f) => [f.q, inlineText(f.a)])
        : [getArticle(locale, p).h1, ...getArticle(locale, p).headings.map((h) => h.text)];
    for (const text of expected) expect(raw).toContain(text.replace(/\s+/g, ' '));
  });
}
