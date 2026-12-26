import { getArticle, getSite } from '@/app/content';
import { pagesOf, type Page } from '@/app/content/pages';
import { formatDate, type Locale } from '@/app/i18n/locales';
import PageLink from '@/components/site/PageLink';
import './article.css';
import Breadcrumbs from './Breadcrumbs';
import Contents from './Contents';
import Markdown from './Markdown';
import NextPages from './NextPages';
import PageList from './PageList';

/** Docs, guides, articles and the list of them. */
export default function ArticlePage({ locale, page }: { locale: Locale; page: Page }) {
  const { common, nav } = getSite(locale);
  const article = getArticle(locale, page);
  if (page.kind === 'list') {
    return (
      <div className="wrap listing">
        <Breadcrumbs locale={locale} page={page} />
        <header>
          <h1>{article.h1}</h1>
          <div className="prose intro">
            <Markdown locale={locale} article={article} part="intro" />
          </div>
        </header>
        <PageList locale={locale} />
      </div>
    );
  }
  return (
    <div className="wrap reading">
      <Breadcrumbs locale={locale} page={page} />
      {page.kind === 'docs' && (
        <nav className="side" aria-label={nav.docs}>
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
        <header>
          <h1>{article.h1}</h1>
          <p className="updated">
            {common.updated} <time dateTime={article.updated}>{formatDate(article.updated, locale)}</time>
          </p>
          <div className="prose intro">
            <Markdown locale={locale} article={article} part="intro" />
          </div>
        </header>
        <Contents locale={locale} article={article} />
        <div className="prose">
          <Markdown locale={locale} article={article} part="rest" />
        </div>
      </article>
      <NextPages locale={locale} page={page} />
    </div>
  );
}
