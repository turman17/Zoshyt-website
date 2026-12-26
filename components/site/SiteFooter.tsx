import { getSite } from '@/app/content';
import { pagesOf } from '@/app/content/pages';
import type { Locale } from '@/app/i18n/locales';
import { FILM_URL, RELEASES_URL, REPO_URL } from '@/app/site';
import { LanguageLinks } from './LanguageSwitch';
import PageLink from './PageLink';

export default function SiteFooter({ locale, path }: { locale: Locale; path: string }) {
  const { footer, nav } = getSite(locale);
  const pages = (kind: 'docs' | 'guides') =>
    pagesOf(kind).map((p) => (
      <li key={p.path}>
        <PageLink locale={locale} path={p.path} current={path} />
      </li>
    ));
  const outside = [[footer.github, REPO_URL], [footer.releases, RELEASES_URL], [footer.film, FILM_URL]];
  return (
    <footer>
      <p>
        <b>{footer.word}</b> {footer.meaning}
      </p>
      <h2>{footer.product}</h2>
      <ul>{pages('docs')}</ul>
      <h2>{footer.guides}</h2>
      <ul>
        {pages('guides')}
        <li>
          <PageLink locale={locale} path="articles/" current={path} />
        </li>
      </ul>
      <h2>{footer.project}</h2>
      <ul>
        {outside.map(([label, href]) => (
          <li key={href}>
            <a href={href} rel="noopener">{label}</a>
          </li>
        ))}
      </ul>
      <nav aria-label={nav.language}>
        <LanguageLinks locale={locale} path={path} />
      </nav>
    </footer>
  );
}
