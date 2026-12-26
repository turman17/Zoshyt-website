import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import { Inline } from '@/components/article/Markdown';
import { QuestionSketches } from './MoreSketches';

export default function Questions({ locale }: { locale: Locale }) {
  const { title, items } = getSite(locale).home.questions;
  return (
    <section id="questions" className="faq">
      <div>
        <h2>{title}</h2>
        <QuestionSketches />
      </div>
      <div>
        {items.map(({ q, a }, i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>
              <Inline text={a} locale={locale} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
