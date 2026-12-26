import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import { Inline } from '@/components/article/Markdown';
import StarLink from '@/components/site/StarLink';
import Hero from './Hero';
import { EndSketches } from './MoreSketches';
import { NotebookPane, TestsPane, WatchPane } from './Panes';
import Questions from './Questions';
import Steps from './Steps';
import './home.css';

export default function HomePage({ locale }: { locale: Locale }) {
  const { why, watch, tests, notebook, privacy, end } = getSite(locale).home;
  const rows = [
    { ...watch, name: 'watch', view: <WatchPane locale={locale} /> },
    { ...tests, name: 'tests', view: <TestsPane locale={locale} /> },
    { ...notebook, name: 'notebook', view: <NotebookPane locale={locale} /> },
  ];
  return (
    <>
      <Hero locale={locale} />
      <section id="how-it-works" className="why rise">
        <p className="why-label">{why.label}</p>
        <div>
          <h2>{why.title}</h2>
          <p>{why.text}</p>
        </div>
      </section>
      {rows.map(({ name, title, text, view }) => (
        <section key={name} className={`row row-${name} rise`}>
          <div className="row-text">
            <h3>{title}</h3>
            <p>
              <Inline text={text} locale={locale} />
            </p>
          </div>
          <div className="row-view">{view}</div>
        </section>
      ))}
      <Steps locale={locale} />
      <section id="privacy" className="privacy">
        <div className="wrap">
          <h2>{privacy.title}</h2>
          <dl>
            {privacy.items.map(({ name, text }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Questions locale={locale} />
      <section className="end">
        <EndSketches />
        <div className="end-card rise">
          <h2>
            {end.title}
            <span className="cursor" aria-hidden="true" />
          </h2>
          <p>
            <a className="btn btn-ink" href="#start">{end.install}</a>
            <StarLink className="btn" locale={locale} />
          </p>
        </div>
      </section>
    </>
  );
}
