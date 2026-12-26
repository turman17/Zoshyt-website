import type { MetadataRoute } from 'next';
import { getArticle, getSite } from './content';
import { PAGES } from './content/pages';
import { LOCALES, languageAlternates, localeUrl } from './i18n/locales';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: localeUrl(locale, page.path),
      lastModified: page.kind === 'home' ? getSite(locale).home.updated : getArticle(locale, page).updated,
      alternates: { languages: languageAlternates(page.path) },
    })),
  );
}
