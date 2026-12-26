import { getSite } from '@/app/content';
import { localeHref, type Locale } from '@/app/i18n/locales';

/** Link to a page of the site with its short name; `current` is the page we are on. */
export default function PageLink({ locale, path, current, children }: { locale: Locale; path: string; current?: string; children?: React.ReactNode }) {
  const { labels } = getSite(locale);
  return (
    <a href={localeHref(locale, `/${path}`)} aria-current={path === current ? 'page' : undefined}>
      {children ?? labels[path as keyof typeof labels]}
    </a>
  );
}
