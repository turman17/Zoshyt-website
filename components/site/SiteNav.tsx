import { getSite } from '@/app/content';
import { localeHref, type Locale } from '@/app/i18n/locales';
import { BASE_PATH, SITE_NAME } from '@/app/site';
import LanguageSwitch from './LanguageSwitch';
import MenuCloser from './MenuCloser';
import PageLink from './PageLink';
import StarLink from './StarLink';

export default function SiteNav({ locale, path }: { locale: Locale; path: string }) {
  const { nav } = getSite(locale);
  const links = (
    <ul>
      <li>
        <a href={localeHref(locale, '/#how-it-works')}>{nav.how}</a>
      </li>
      <li>
        <PageLink locale={locale} path="articles/" current={path} inside={/^(guides|articles)\//.test(path)}>{nav.guides}</PageLink>
      </li>
      <li>
        <PageLink locale={locale} path="docs/install/" current={path} inside={path.startsWith('docs/')}>{nav.docs}</PageLink>
      </li>
      <li>
        <StarLink locale={locale} />
      </li>
    </ul>
  );
  return (
    <header className="site-nav" data-home={path === '' ? '' : undefined}>
      <div className="wrap">
        {/* The wordmark starts with the З of «зошит» */}
        <a className="brand" href={localeHref(locale, '/')}>
          <img src={`${BASE_PATH}/favicon.svg`} alt="" width="34" height="34" />
          <span>
            <span aria-hidden="true">З</span>
            <span className="sr-only">{SITE_NAME[0]}</span>
            {SITE_NAME.slice(1)}
          </span>
        </a>
        <nav className="site-links" aria-label={nav.label}>{links}</nav>
        <LanguageSwitch locale={locale} path={path} />
        <PageLink className="btn btn-ink" locale={locale} path="docs/install/">{nav.install}</PageLink>
        {/* On narrow screens this menu replaces the links above */}
        <details className="site-menu" data-menu="site">
          <summary>{nav.menu}</summary>
          <nav aria-label={nav.menu}>{links}</nav>
        </details>
      </div>
      <MenuCloser />
    </header>
  );
}
