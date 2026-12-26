import { DEFAULT_LOCALE, LOCALES, isLocale, localePath, type Locale } from '@/app/i18n/locales';
import { PAGES, type Page } from './pages';

/** One route, app/[[...path]], serves all pages in all languages. */
export type RouteParams = Promise<{ path?: string[] }>;

export const allRoutes = () =>
  LOCALES.flatMap((locale) => PAGES.map((page) => ({ path: localePath(locale, page.path).split('/').filter(Boolean) })));

export async function resolveRoute(params: RouteParams): Promise<{ locale: Locale; page: Page }> {
  const parts = (await params).path ?? [];
  const prefixed = parts.length > 0 && isLocale(parts[0]);
  const path = (prefixed ? parts.slice(1) : parts).map((s) => `${s}/`).join('');
  const page = PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`No page at ${path}`);
  return { locale: prefixed ? (parts[0] as Locale) : DEFAULT_LOCALE, page };
}
