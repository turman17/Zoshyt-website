import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { getArticle } from '../app/content';
import { imageUrls } from '../app/content/images';
import { markdownPath } from '../app/content/pages';
import { LOCALES, localePath, localeUrl } from '../app/i18n/locales';
import { BASE_PATH, SITE_URL } from '../app/site';
import { OUT, SITE_PAGES, readOut } from './helpers';

const english = SITE_PAGES.filter((p) => p.locale === 'en');

test('sitemap lists every page in every language with its alternates', () => {
  const xml = readOut('sitemap.xml');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs.sort()).toEqual(SITE_PAGES.map((p) => localeUrl(p.locale, p.page.path)).sort());
  expect(xml.match(/<xhtml:link rel="alternate"/g)?.length).toBe(locs.length * (LOCALES.length + 1));
  expect(xml.match(/<lastmod>\d{4}-\d\d-\d\d/g)?.length).toBe(locs.length);
});

test('the sitemap and the Markdown versions name the pictures of a page', () => {
  const entries = readOut('sitemap.xml').split('<url>');
  for (const { page, locale } of SITE_PAGES.filter((p) => p.page.kind === 'guides' || p.page.kind === 'articles')) {
    const urls = imageUrls(getArticle(locale, page));
    const entry = entries.find((e) => e.includes(`<loc>${localeUrl(locale, page.path)}</loc>`))!;
    expect([...entry.matchAll(/<image:loc>([^<]+)</g)].map((m) => m[1])).toEqual(urls);
    const text = readOut(localePath(locale, markdownPath(page.path)));
    for (const url of urls) {
      expect(existsSync(join(OUT, url.slice(SITE_URL.length))), url).toBe(true);
      expect(text).toContain(`](${url} "`);
    }
  }
});

test('robots.txt lets everyone in and names the sitemap', () => {
  const body = readOut('robots.txt');
  expect(body).toContain('User-Agent: *\nAllow: /');
  expect(body).not.toContain('Disallow');
  expect(body).toContain(`Sitemap: ${SITE_URL}sitemap.xml`);
});

test('manifest points at files that exist', () => {
  const manifest = JSON.parse(readOut('manifest.webmanifest'));
  expect(manifest.start_url).toBe(`${BASE_PATH}/`);
  for (const icon of manifest.icons) expect(existsSync(join(OUT, icon.src.slice(BASE_PATH.length))), icon.src).toBe(true);
});

test('every page has a Markdown version with absolute links', () => {
  for (const { page, locale } of SITE_PAGES) {
    const file = localePath(locale, markdownPath(page.path));
    const text = readOut(file);
    expect(text, file).toMatch(/^# \S/);
    expect(text, file).toContain(localeUrl(locale, page.path));
    expect(text, file).not.toMatch(/\]\(\//);
  }
});

test('llms.txt links every English page, llms-full.txt holds their text', () => {
  const index = readOut('llms.txt');
  const full = readOut('llms-full.txt');
  expect(index).toMatch(/^# Zoshyt\n\n> \S/);
  for (const { page } of english) {
    expect(index).toContain(`(${SITE_URL}${markdownPath(page.path)})`);
    expect(full).toContain(readOut(markdownPath(page.path)).trim());
  }
  expect(index).toContain(`${SITE_URL}llms-full.txt`);
});

test('no Markdown parser is sent to the browser', async () => {
  const { globSync } = await import('node:fs');
  const chunks = globSync('_next/static/**/*.js', { cwd: OUT });
  expect(chunks.length).toBeGreaterThan(0);
  for (const chunk of chunks) expect(readOut(chunk), chunk).not.toContain('blockquote');
});
