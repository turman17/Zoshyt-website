import { getSite, type Article } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';

/** Links to the h2 sections of the page. */
export default function Contents({ article, locale }: { article: Article; locale: Locale }) {
  const sections = article.headings.filter((h) => h.depth === 2);
  if (sections.length < 2) return null;
  const { contents } = getSite(locale).common;
  return (
    <nav className="contents" aria-label={contents}>
      <p>{contents}</p>
      <ol>
        {sections.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`}>{h.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
