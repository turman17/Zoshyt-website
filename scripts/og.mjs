// Draws the 1200x630 share picture of every page and language into public/og/, and the PNG icons into
// public/assets/. Git ignores public/og: each build draws what is missing or has a new text (cards.json keeps
// a hash per picture). Needs Google Chrome; in CI, Playwright's Chromium.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import { getArticle, getSite } from '../app/content/index.ts';
import { PAGES, pageName } from '../app/content/pages.ts';
import { LOCALES } from '../app/i18n/locales.ts';
import { SITE_NAME } from '../app/site.ts';

const OG = 'public/og';
const TABS = 6;
const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const logo = readFileSync('public/favicon.svg', 'utf8');
// Fonts from npm, so that the pictures are the same on every machine
const CJK = { ja: ['noto-serif-jp', 'Noto Serif JP Variable'], ko: ['noto-serif-kr', 'Noto Serif KR Variable'], 'zh-CN': ['noto-serif-sc', 'Noto Serif SC Variable'] };
const stylesheets = (locale) =>
  ['source-serif-4', 'jetbrains-mono', ...(CJK[locale] ? [CJK[locale][0]] : [])].map((f) => `<link rel="stylesheet" href="http://fonts/${f}/index.css">`).join('');
const serveFont = (route) => {
  const body = readFileSync(join('node_modules/@fontsource-variable', new URL(route.request().url()).pathname));
  const contentType = route.request().url().endsWith('.css') ? 'text/css' : 'font/woff2';
  return route.fulfill({ body, contentType, headers: { 'access-control-allow-origin': '*' } });
};

const card = ({ locale, title, label }) => `<!doctype html><html lang="${locale}"><meta charset="utf-8">${stylesheets(locale)}<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;padding:68px 80px 78px;display:flex;flex-direction:column;color:#141414;
background:linear-gradient(#ead9bd66 1px,transparent 1px) 0 -1px/30px 30px,linear-gradient(90deg,#ead9bd66 1px,transparent 1px) -1px 0/30px 30px,#FEF4E7;
border-bottom:14px solid #FF9500;font-family:'Source Serif 4 Variable'${CJK[locale] ? `,'${CJK[locale][1]}'` : ''},serif}
.brand{display:flex;align-items:center;gap:18px;font:600 36px 'JetBrains Mono Variable',monospace;letter-spacing:-.04em}.brand svg{width:60px;height:60px}
p{margin-top:auto;font-size:30px;color:#B25A00}
h1{margin-top:14px;font-weight:500;font-size:${title.length > (CJK[locale] ? 22 : 40) ? 68 : 84}px;line-height:1.08;letter-spacing:${CJK[locale] ? 0 : '-.022em'};text-wrap:balance;word-break:${{ ko: 'keep-all', ja: 'auto-phrase' }[locale] ?? 'normal'}}
</style><div class="brand">${logo}${SITE_NAME}</div><p>${esc(label)}</p><h1>${esc(title)}</h1></html>`;

const cards = LOCALES.flatMap((locale) => {
  const { home, labels, nav } = getSite(locale);
  return PAGES.map((page) => {
    const title = page.kind === 'home' ? home.hero.title : getArticle(locale, page).h1;
    const label = page.kind === 'home' ? home.facts[2].replaceAll('*', '') : page.kind === 'docs' ? nav.docs : labels['articles/'];
    const html = card({ locale, title, label });
    return { file: `${locale}/${pageName(page.path)}.jpg`, html, hash: createHash('sha1').update(html).digest('hex') };
  });
});
const icons = [['apple-touch-icon', 180], ['icon-192', 192], ['icon-512', 512]].filter(([name]) => !existsSync(`public/assets/${name}.png`));

const list = join(OG, 'cards.json');
const known = existsSync(list) ? JSON.parse(readFileSync(list, 'utf8')) : {};
const todo = cards.filter((c) => known[c.file] !== c.hash || !existsSync(join(OG, c.file)));

if (todo.length || icons.length) {
  for (const locale of LOCALES) mkdirSync(join(OG, locale), { recursive: true });
  const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' });
  try {
    for (const [name, size] of icons) {
      const tab = await browser.newPage({ viewport: { width: size, height: size } });
      // iOS rounds its icon itself, so that one has a full square behind the logo
      const ground = name.startsWith('apple') ? '#141414' : 'transparent';
      await tab.setContent(`<style>*{margin:0;background:${ground}}svg{display:block;width:100vw;height:100vh}</style>${logo}`);
      await tab.screenshot({ path: `public/assets/${name}.png`, omitBackground: true });
      await tab.close();
    }
    const queue = [...todo];
    await Promise.all(
      Array.from({ length: Math.min(TABS, queue.length) }, async () => {
        const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
        await tab.route('http://fonts/**', serveFont);
        for (let c = queue.shift(); c; c = queue.shift()) {
          await tab.setContent(c.html);
          await tab.evaluate(() => document.fonts.ready);
          await tab.screenshot({ path: join(OG, c.file), type: 'jpeg', quality: 86 });
        }
      }),
    );
  } finally {
    await browser.close();
  }
  writeFileSync(list, JSON.stringify(Object.fromEntries(cards.map((c) => [c.file, c.hash]))));
}
console.log(`og: ${todo.length} of ${cards.length} pictures drawn`);
