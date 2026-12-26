import { getArticle, getSite } from '@/app/content';
import { pagesOf, type Page } from '@/app/content/pages';
import type { Locale } from '@/app/i18n/locales';
import PageLink from '@/components/site/PageLink';

const RELATED = 3;

/** The end of a page: the previous and next one in the docs, or the guides and articles that follow this one. */
export default function NextPages({ locale, page }: { locale: Locale; page: Page }) {
  if (page.kind === 'docs') {
    const docs = pagesOf('docs');
    const at = docs.indexOf(page);
    const [previous, next] = [docs[at - 1], docs[at + 1]];
    return (
      <div className="pager">
        {previous && <PageLink className="previous" locale={locale} path={previous.path} />}
        {next && <PageLink className="next" locale={locale} path={next.path} />}
      </div>
    );
  }
  const all = [...pagesOf('guides'), ...pagesOf('articles')];
  const at = all.indexOf(page);
  const related = Array.from({ length: RELATED }, (_, i) => all[(at + 1 + i) % all.length]);
  return (
    <section className="related" aria-labelledby="related">
      <h2 id="related">{getSite(locale).labels['articles/']}</h2>
      <ul>
        {related.map((other) => (
          <li key={other.path}>
            <PageLink locale={locale} path={other.path}>{getArticle(locale, other).h1}</PageLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
