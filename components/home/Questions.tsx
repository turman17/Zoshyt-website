import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import { Inline } from '@/components/article/Markdown';

export default function Questions({ locale }: { locale: Locale }) {
  const { title, items } = getSite(locale).home.questions;
  return (
    <section id="questions">
      <h2>{title}</h2>
      {items.map(({ q, a }, i) => (
        <details key={q} open={i === 0}>
          <summary>{q}</summary>
          <p>
            <Inline text={a} locale={locale} />
          </p>
        </details>
      ))}
    </section>
  );
}
