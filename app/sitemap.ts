import type { MetadataRoute } from 'next';
import { getArticle, getSite } from './content';
import { imageUrls } from './content/images';
import { PAGES } from './content/pages';
import { LOCALES, languageAlternates, localeUrl } from './i18n/locales';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    LOCALES.map((locale) => {
      const article = page.kind === 'home' ? null : getArticle(locale, page);
      const images = article ? imageUrls(article) : [];
      return {
        url: localeUrl(locale, page.path),
        lastModified: article?.updated ?? getSite(locale).home.updated,
        alternates: { languages: languageAlternates(page.path) },
        ...(images.length > 0 && { images }),
      };
    }),
  );
}
