import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { getArticle, getSite, missingFiles, parseArticle, questionsOf, readText } from '../app/content';
import { ENGLISH_FALLBACK } from '../app/content/fallback';
import { PAGES, sourceFile } from '../app/content/pages';
import { LOCALES } from '../app/i18n/locales';

test('every language has every text', () => {
  const missing = missingFiles();
  test.skip(ENGLISH_FALLBACK && !process.env.CI, `ENGLISH_FALLBACK is on, ${missing.length} files missing`);
  expect(missing).toEqual([]);
});

test('a missing text is English with the fallback and an error without it', () => {
  // A name that no language but English can have
  expect(() => readText('de', 'no-such-file.md', false)).toThrow('Missing text: content/de/no-such-file.md');
  expect(() => readText('en', 'docs/install.md', false)).not.toThrow();
});

const shape = (value: unknown): unknown =>
  Array.isArray(value)
    ? value.map(shape)
    : value && typeof value === 'object'
      ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]))
      : typeof value;

for (const locale of LOCALES) {
  const own = (file: string) => existsSync(join('content', locale, file));

  test(`${locale}: site.json has the keys of the English one`, () => {
    expect(shape(getSite(locale))).toEqual(shape(getSite('en')));
  });

  test(`${locale}: the texts have the headings of the English ones`, () => {
    for (const page of PAGES.filter((p) => p.kind !== 'home' && own(sourceFile(p)))) {
      const depths = (l: typeof locale) => getArticle(l, page).headings.map((h) => h.depth);
      expect(depths(locale), sourceFile(page)).toEqual(depths('en'));
      expect(getArticle(locale, page).updated, sourceFile(page)).toMatch(/^\d{4}-\d\d-\d\d$/);
    }
  });
}

test('front matter, heading ids and questions are read from Markdown', () => {
  const source = '---\ntitle: One: two\ndescription: "D"\nh1: H\nupdated: 2026-12-26\n---\n\nIntro.\n\n## Set `up` it\n\n## Set up it\n\n## Questions\n\n### Is it **free**?\n\nYes, [MIT](https://x.y).\n';
  const a = parseArticle(source, 'x.md');
  expect([a.title, a.description, a.h1]).toEqual(['One: two', 'D', 'H']);
  expect(a.headings.map((h) => h.id)).toEqual(['set-up-it', 'set-up-it-1', 'questions', 'is-it-free']);
  expect(questionsOf(a)).toEqual([{ q: 'Is it free?', a: 'Yes, MIT.' }]);
  expect(() => parseArticle('---\ntitle: T\n---\n', 'x.md')).toThrow('x.md: no "description"');
});
