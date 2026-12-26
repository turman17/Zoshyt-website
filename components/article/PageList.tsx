import { getArticle, getSite } from '@/app/content';
import { pagesOf } from '@/app/content/pages';
import type { Locale } from '@/app/i18n/locales';
import PageLink from '@/components/site/PageLink';

/** The guides and articles with their descriptions, for /articles/. */
export default function PageList({ locale }: { locale: Locale }) {
  return (['guides', 'articles'] as const).map((kind) => (
    <section className="page-list" key={kind} aria-labelledby={kind}>
      <h2 id={kind}>{getSite(locale).list[kind]}</h2>
      <ul>
        {pagesOf(kind).map((page) => {
          const { h1, description } = getArticle(locale, page);
          return (
            <li key={page.path}>
              <h3>
                <PageLink locale={locale} path={page.path}>{h1}</PageLink>
              </h3>
              <p>{description}</p>
            </li>
          );
        })}
      </ul>
    </section>
  ));
}
