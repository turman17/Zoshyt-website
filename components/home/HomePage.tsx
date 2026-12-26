import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import { Inline } from '@/components/article/Markdown';
import StarLink from '@/components/site/StarLink';
import Hero from './Hero';
import { NotebookPane, TestsPane, WatchPane } from './Panes';
import Questions from './Questions';
import Steps from './Steps';

export default function HomePage({ locale }: { locale: Locale }) {
  const { why, watch, tests, notebook, privacy, end } = getSite(locale).home;
  const rows = [
    { ...watch, view: <WatchPane locale={locale} /> },
    { ...tests, view: <TestsPane locale={locale} /> },
    { ...notebook, view: <NotebookPane locale={locale} /> },
  ];
  return (
    <>
      <Hero locale={locale} />
      <section id="how-it-works">
        <p>{why.label}</p>
        <h2>{why.title}</h2>
        <p>{why.text}</p>
      </section>
      {rows.map(({ title, text, view }) => (
        <section key={title}>
          <h3>{title}</h3>
          <p>
            <Inline text={text} locale={locale} />
          </p>
          {view}
        </section>
      ))}
      <Steps locale={locale} />
      <section id="privacy">
        <h2>{privacy.title}</h2>
        <dl>
          {privacy.items.map(({ name, text }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Questions locale={locale} />
      <section>
        <h2 style={{ whiteSpace: 'pre-line' }}>{end.title}</h2>
        <p>
          <a href="#start">{end.install}</a>
        </p>
        <p>
          <StarLink locale={locale} />
        </p>
      </section>
    </>
  );
}
