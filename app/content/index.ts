import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked, type Token, type Tokens } from 'marked';
import type siteEn from '../../content/en/site.json';
import type shared from '../../content/shared.json';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '../i18n/locales.ts';
import { ENGLISH_FALLBACK } from './fallback.ts';
import { PAGES, sourceFile, type Page } from './pages.ts';

/** Reads content/ while the site is built. Never import it from a client component. */
export type SiteCopy = typeof siteEn;
export type SharedCopy = typeof shared;
export type Article = {
  title: string;
  description: string;
  h1: string;
  updated: string;
  /** Markdown without the front matter */
  body: string;
  tokens: Token[];
  /** h2 and h3 in order. Their ids come from the English file, so /docs/install/#remove works in every language. */
  headings: { id: string; depth: number; text: string }[];
};

const ROOT = join(process.cwd(), 'content');
const cache = new Map<string, unknown>();
function cached<T>(key: string, make: () => T): T {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key) as T;
}

export function missingFiles(): string[] {
  return LOCALES.flatMap((l) => PAGES.map((p) => `${l}/${sourceFile(p)}`)).filter((f) => !existsSync(join(ROOT, f)));
}

export function readText(locale: Locale, file: string, fallback = ENGLISH_FALLBACK): string {
  const own = join(ROOT, locale, file);
  if (!existsSync(own) && fallback) return readFileSync(join(ROOT, DEFAULT_LOCALE, file), 'utf8');
  if (!existsSync(own)) throw new Error(`Missing text: content/${locale}/${file}`);
  return readFileSync(own, 'utf8');
}

export const getSite = (locale: Locale) =>
  cached(`site ${locale}`, () => JSON.parse(readText(locale, 'site.json')) as SiteCopy);

export const getShared = () => cached('shared', () => JSON.parse(readFileSync(join(ROOT, 'shared.json'), 'utf8')) as SharedCopy);

export const getArticle = (locale: Locale, page: Page): Article =>
  cached(`${locale} ${page.path}`, () => {
    const file = sourceFile(page);
    const article = parseArticle(readText(locale, file), `${locale}/${file}`);
    if (locale === DEFAULT_LOCALE) return article;
    const english = getArticle(DEFAULT_LOCALE, page).headings;
    return { ...article, headings: article.headings.map((h, i) => ({ ...h, id: english[i]?.id ?? h.id })) };
  });

export function parseArticle(source: string, name: string): Article {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${name}: no front matter`);
  const meta: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const at = line.indexOf(':');
    meta[line.slice(0, at).trim()] = line.slice(at + 1).trim().replace(/^(["'])(.*)\1$/, '$2');
  }
  for (const key of ['title', 'description', 'h1', 'updated']) if (!meta[key]) throw new Error(`${name}: no "${key}" in the front matter`);

  const body = match[2].trim();
  const tokens = marked.lexer(body);
  const seen = new Map<string, number>();
  const headings = tokens
    .filter((t): t is Tokens.Heading => t.type === 'heading')
    .map((t) => {
      const text = plainText(t.tokens);
      const slug = text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
      const n = seen.get(slug) ?? 0;
      seen.set(slug, n + 1);
      return { id: n ? `${slug}-${n}` : slug, depth: t.depth, text };
    });
  const { title, description, h1, updated } = meta;
  return { title, description, h1, updated, body, tokens, headings };
}

const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };
export const decodeEntities = (text: string) => text.replace(/&(amp|lt|gt|quot|#39);/g, (e) => ENTITIES[e]);

/** Text of Markdown tokens without the markers, for headings and structured data. */
export function plainText(tokens: Token[]): string {
  return tokens
    .map((t) => {
      if (t.type === 'space' || t.type === 'br') return ' ';
      if (t.type === 'list') return (t as Tokens.List).items.map((i) => plainText(i.tokens)).join(' ');
      if (t.type === 'table') {
        const { header, rows } = t as Tokens.Table;
        return [header, ...rows].map((row) => row.map((c) => plainText(c.tokens)).join(' ')).join(' ');
      }
      if ('tokens' in t && t.tokens) return plainText(t.tokens);
      return decodeEntities('text' in t ? String(t.text) : '');
    })
    .join('');
}

export const inlineText = (markdown: string) => plainText(marked.lexer(markdown)).trim();

/** The page's `## Questions` section, if it has one, as question and answer. */
export function questionsOf({ tokens, headings }: Article): { q: string; a: string }[] {
  const list: { q: string; a: string }[] = [];
  let heading = -1;
  let inside = false;
  for (const token of tokens) {
    if (token.type === 'heading') {
      const { id, depth, text } = headings[++heading];
      if (depth <= 2) inside = id === 'questions';
      else if (inside) list.push({ q: text, a: '' });
    } else if (inside && list.length) {
      const last = list[list.length - 1];
      last.a = `${last.a} ${plainText([token])}`.trim();
    }
  }
  return list;
}
