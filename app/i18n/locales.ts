import { BASE_PATH, SITE_URL } from '../site.ts';

export const LOCALES = ['en', 'uk', 'de', 'es', 'fr', 'pt-BR', 'ja', 'ko', 'zh-CN'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** Each language's own name, for the language switch. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  uk: 'Українська',
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  'pt-BR': 'Português (Brasil)',
  ja: '日本語',
  ko: '한국어',
  'zh-CN': '简体中文',
};

export const OG_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  uk: 'uk_UA',
  de: 'de_DE',
  es: 'es_ES',
  fr: 'fr_FR',
  'pt-BR': 'pt_BR',
  ja: 'ja_JP',
  ko: 'ko_KR',
  'zh-CN': 'zh_CN',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** 'de' + 'docs/install/' → 'de/docs/install/'; English has no prefix. */
export function localePath(locale: Locale, path: string): string {
  return locale === DEFAULT_LOCALE ? path : `${locale}/${path}`;
}

/** Link for the browser: 'de' + '/docs/install/#remove' → '/Zoshyt-website/de/docs/install/#remove'. */
export function localeHref(locale: Locale, href: string): string {
  return `${BASE_PATH}/${localePath(locale, href.slice(1))}`;
}

/** Absolute address of a page; `path` as in PAGES, e.g. 'docs/install/'. */
export function localeUrl(locale: Locale, path: string): string {
  return `${SITE_URL}${localePath(locale, path)}`;
}

/** hreflang map of a page: every language, and x-default for English. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((l) => [l, localeUrl(l, path)])),
    'x-default': localeUrl(DEFAULT_LOCALE, path),
  };
}

export function formatDate(iso: string, locale: Locale): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' });
}
