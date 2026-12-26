import type { Metadata, Viewport } from 'next';
import { getArticle, getSite } from '@/app/content';
import { markdownPath, pageName, type Page } from '@/app/content/pages';
import { LOCALES, OG_LOCALES, languageAlternates, localeUrl, type Locale } from '@/app/i18n/locales';
import { BASE_PATH, SITE_NAME, SITE_URL, THEME_COLOR_DARK, THEME_COLOR_LIGHT } from '@/app/site';

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${BASE_PATH}/assets/icon-192.png`, sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: `${BASE_PATH}/assets/apple-touch-icon.png`, sizes: '180x180' }],
  },
};

export const baseViewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLOR_LIGHT },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLOR_DARK },
  ],
};

/** Share picture of a page, made by scripts/og.mjs. */
export const ogImageUrl = (locale: Locale, page: Page) => `${SITE_URL}og/${locale}/${pageName(page.path)}.jpg`;

export function pageMetadata(locale: Locale, page: Page): Metadata {
  const site = getSite(locale);
  const article = page.kind === 'home' ? null : getArticle(locale, page);
  const { title, description } = article ?? site.home;
  const url = localeUrl(locale, page.path);
  const image = { url: ogImageUrl(locale, page), width: 1200, height: 630, alt: article?.h1 ?? site.home.hero.title };
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(page.path),
      types: { 'text/markdown': localeUrl(locale, markdownPath(page.path)) },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALES[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
      images: [image],
      ...(article && page.kind !== 'list' ? { type: 'article', modifiedTime: article.updated } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}
