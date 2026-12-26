import { getShared, getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import { BASE_PATH } from '@/app/site';
import { Inline } from '@/components/article/Markdown';

// React has no types for MathML
const formula = (result: string) =>
  `<math><mi mathvariant="normal">${result}</mi><mo>=</mo><mi>max</mi><mrow><mo>(</mo><mn>0</mn><mo>,</mo><mrow><mo>⌈</mo>` +
  '<mfrac><mrow><mn>120</mn><mi>h</mi><mo>+</mo><mn>90</mn><mi>i</mi><mo>−</mo><mn>1000</mn><mi>f</mi></mrow><mn>1000</mn></mfrac>' +
  '<mo>⌉</mo></mrow><mo>)</mo></mrow></math>';

/** The panes of the home page. Prose comes from site.json, terminal output from content/shared.json. */
export function WatchPane({ locale }: { locale: Locale }) {
  const { pane } = getSite(locale).home.watch;
  const { time, status, keys } = getShared().panes.watch;
  return (
    <figure>
      <p>{time}</p>
      <p>
        <Inline text={pane.todo} locale={locale} />
      </p>
      <p>{time}</p>
      <p>
        <b>{pane.title}</b>
      </p>
      <ol>
        {pane.flow.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p>{pane.text}</p>
      <p dangerouslySetInnerHTML={{ __html: formula(pane.result) }} />
      <p>
        {status} {keys}
      </p>
    </figure>
  );
}

export function TestsPane({ locale }: { locale: Locale }) {
  const { pane } = getSite(locale).home.tests;
  const t = getShared().panes.tests;
  return (
    <figure>
      <div>
        <p>{t.failedHead}</p>
        <p>{t.failed}</p>
        <ul>
          {t.names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <pre>{t.trace}</pre>
        <p>{t.where}</p>
        <p>
          {t.failedStatus} {t.keys}
        </p>
      </div>
      <div>
        <p>{t.passedHead}</p>
        <p>{t.passed}</p>
        <p>{t.noteHead}</p>
        <p>
          <Inline text={pane.fixed} locale={locale} />
        </p>
        <p>
          <Inline text={pane.why} locale={locale} />
        </p>
        <p>
          {t.passedStatus} {t.keys}
        </p>
      </div>
    </figure>
  );
}

export function NotebookPane({ locale }: { locale: Locale }) {
  const { code, output, status, keys } = getShared().panes.notebook;
  return (
    <figure>
      <pre>{code}</pre>
      {output.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <img src={`${BASE_PATH}/assets/plot.svg`} width="446" height="216" alt={getSite(locale).home.notebook.plot} loading="lazy" />
      <p>
        {status} {keys}
      </p>
    </figure>
  );
}
