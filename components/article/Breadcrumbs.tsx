import { getSite } from '@/app/content';
import type { Page } from '@/app/content/pages';
import type { Locale } from '@/app/i18n/locales';
import { breadcrumbs } from '@/app/seo/jsonld';
import PageLink from '@/components/site/PageLink';

export default function Breadcrumbs({ locale, page }: { locale: Locale; page: Page }) {
  return (
    <nav className="crumbs" aria-label={getSite(locale).common.breadcrumbs}>
      <ol>
        {breadcrumbs(locale, page).map(({ path, name }) => (
          <li key={path}>{path === page.path ? <span aria-current="page">{name}</span> : <PageLink locale={locale} path={path} />}</li>
        ))}
      </ol>
    </nav>
  );
}
