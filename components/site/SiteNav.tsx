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
        <PageLink locale={locale} path="articles/" current={path}>{nav.guides}</PageLink>
      </li>
      <li>
        <PageLink locale={locale} path="docs/install/">{nav.docs}</PageLink>
      </li>
      <li>
        <StarLink locale={locale} />
      </li>
    </ul>
  );
  return (
    <header>
      <a href={localeHref(locale, '/')}>
        <img src={`${BASE_PATH}/favicon.svg`} alt="" width="34" height="34" />
        {SITE_NAME}
      </a>
      <nav aria-label={nav.label}>{links}</nav>
      <LanguageSwitch locale={locale} path={path} />
      <PageLink locale={locale} path="docs/install/">{nav.install}</PageLink>
      {/* For phones: the design shows either this menu or the links above */}
      <details data-menu="site">
        <summary>{nav.menu}</summary>
        {links}
      </details>
      <MenuCloser />
    </header>
  );
}
