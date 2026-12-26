import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LOCALES, localePath, type Locale } from '../app/i18n/locales';
import { PAGES, type Page } from '../app/content/pages';

export const OUT = join(process.cwd(), 'out');
export const readOut = (file: string) => readFileSync(join(OUT, file), 'utf8');

/** Every page in every language. `rel` is its path relative to the site's address, e.g. 'ja/docs/install/'. */
export const SITE_PAGES: { page: Page; locale: Locale; rel: string }[] = PAGES.flatMap((page) =>
  LOCALES.map((locale) => ({ page, locale, rel: localePath(locale, page.path) })),
);

/** JSON-LD types that each kind of page must carry. */
export const SCHEMA_TYPES: Record<Page['kind'], string[]> = {
  home: ['Organization', 'SoftwareApplication', 'FAQPage', 'VideoObject'],
  docs: ['BreadcrumbList', 'TechArticle'],
  guides: ['BreadcrumbList', 'TechArticle', 'FAQPage'],
  articles: ['BreadcrumbList', 'TechArticle', 'FAQPage'],
  list: ['BreadcrumbList', 'CollectionPage'],
};
