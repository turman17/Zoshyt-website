import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import SiteFooter from './SiteFooter';
import SiteNav from './SiteNav';

/** Menu, main part and footer around a page. `path` as in PAGES, e.g. 'docs/install/'. */
export default function PageShell({ locale, path, children }: { locale: Locale; path: string; children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">{getSite(locale).nav.skip}</a>
      <SiteNav locale={locale} path={path} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter locale={locale} path={path} />
    </>
  );
}
