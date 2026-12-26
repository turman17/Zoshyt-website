import { getArticle, getSite } from '@/app/content';
import { pagesOf, type Page } from '@/app/content/pages';
import { formatDate, type Locale } from '@/app/i18n/locales';
import PageLink from '@/components/site/PageLink';
import Breadcrumbs from './Breadcrumbs';
import Contents from './Contents';
import Markdown from './Markdown';
import PageList from './PageList';

/** Docs, guides, articles and the list of them. */
export default function ArticlePage({ locale, page }: { locale: Locale; page: Page }) {
  const { common, nav } = getSite(locale);
  const article = getArticle(locale, page);
  return (
    <>
      <Breadcrumbs locale={locale} page={page} />
      {page.kind === 'docs' && (
        <nav aria-label={nav.docs}>
          <ul>
            {pagesOf('docs').map(({ path }) => (
              <li key={path}>
                <PageLink locale={locale} path={path} current={page.path} />
              </li>
            ))}
          </ul>
        </nav>
      )}
      <article>
        <h1>{article.h1}</h1>
        {page.kind !== 'list' && (
          <p>
            {common.updated} <time dateTime={article.updated}>{formatDate(article.updated, locale)}</time>
          </p>
        )}
        <Contents locale={locale} article={article} />
        <Markdown locale={locale} article={article} />
        {page.kind === 'list' && <PageList locale={locale} />}
      </article>
    </>
  );
}
