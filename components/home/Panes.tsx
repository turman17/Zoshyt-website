import { getShared, getSite, inlineText } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import { BASE_PATH } from '@/app/site';
import { Inline } from '@/components/article/Markdown';

// React has no types for MathML
const formula = (result: string) =>
  `<math><mi mathvariant="normal">${result}</mi><mo>=</mo><mi>max</mi><mrow><mo>(</mo><mn>0</mn><mo>,</mo><mrow><mo>⌈</mo>` +
  '<mfrac><mrow><mn>120</mn><mi>h</mi><mo>+</mo><mn>90</mn><mi>i</mi><mo>−</mo><mn>1000</mn><mi>f</mi></mrow><mn>1000</mn></mfrac>' +
  '<mo>⌉</mo></mrow><mo>)</mo></mrow></math>';

/** A drawn terminal window. Screen readers get one sentence, `label`, instead of its parts. */
function Terminal({ label, status, children }: { label: string; status: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="term" role="img" aria-label={label}>
      <div className="term-bar">
        <i />
        <i />
        <i />
      </div>
      <div className="term-body">{children}</div>
      <div className="term-status">{status}</div>
    </div>
  );
}

function Card({ n, on, children }: { n: number; on?: boolean; children: React.ReactNode }) {
  return (
    <div className={on ? 'card card-on' : 'card'}>
      <span>{n}</span>
      <div>{children}</div>
    </div>
  );
}

/** On phones the test card shows only the lines of the trace that say what went wrong. */
const trace = (text: string) =>
  text.split('\n').map((line, i, all) => (
    <span key={line} className={i === 0 || i === all.length - 1 ? 'wide' : undefined}>
      {line}
    </span>
  ));

const Status = ({ text, keys }: { text: string; keys: string }) => (
  <>
    {text}
    <span className="keys wide">{keys}</span>
  </>
);

/** Colours the words and strings of the short Python cell. */
const highlight = (code: string) =>
  code.split(/(\bfor\b|\bin\b|"[^"]*")/).map((part, i) => (i % 2 ? <span key={i} className={part[0] === '"' ? 'string' : 'keyword'}>{part}</span> : part));

/** The panes of the home page. Prose comes from site.json, terminal output from content/shared.json. */
export function WatchPane({ locale }: { locale: Locale }) {
  const { pane } = getSite(locale).home.watch;
  const { time, status, keys } = getShared().panes.watch;
  return (
    <Terminal label={`${pane.title}: ${pane.flow.join(' → ')}`} status={<Status text={status} keys={keys} />}>
      <Card n={1}>
        <p className="dim">{time}</p>
        <p>
          <Inline text={pane.todo} locale={locale} />
        </p>
      </Card>
      <Card n={2} on>
        <p className="dim">{time}</p>
        <p>
          <b>{pane.title}</b>
        </p>
        <ol className="flow">
          {pane.flow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>{pane.text}</p>
        <p className="formula" dangerouslySetInnerHTML={{ __html: formula(pane.result) }} />
      </Card>
    </Terminal>
  );
}

export function TestsPane({ locale }: { locale: Locale }) {
  const { pane } = getSite(locale).home.tests;
  const t = getShared().panes.tests;
  return (
    <Terminal
      label={`${t.failed} → ${t.passed}. ${inlineText(pane.fixed)}`}
      status={
        <div className="flip">
          <div>
            <Status text={t.failedStatus} keys={t.keys} />
          </div>
          <div>
            <Status text={t.passedStatus} keys={t.keys} />
          </div>
        </div>
      }
    >
      <div className="flip">
        <div>
          <Card n={3} on>
            <p className="dim">{t.failedHead}</p>
            <p className="failed">{t.failed}</p>
            {t.names.map((name) => (
              <p key={name}>{name}</p>
            ))}
            <pre className="trace">{trace(t.trace)}</pre>
            <p>{t.where}</p>
          </Card>
        </div>
        <div>
          <Card n={3}>
            <p className="dim">{t.passedHead}</p>
            <p className="passed">{t.passed}</p>
          </Card>
          <Card n={4} on>
            <p className="dim">{t.noteHead}</p>
            <p>
              <Inline text={pane.fixed} locale={locale} />
            </p>
            <p className="gap">
              <Inline text={pane.why} locale={locale} />
            </p>
          </Card>
        </div>
      </div>
    </Terminal>
  );
}

export function NotebookPane({ locale }: { locale: Locale }) {
  const { code, output, status, keys } = getShared().panes.notebook;
  const { plot } = getSite(locale).home.notebook;
  return (
    <Terminal label={plot} status={<Status text={status} keys={keys} />}>
      <Card n={3} on>
        <pre className="cell">{highlight(code)}</pre>
        {output.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <img src={`${BASE_PATH}/assets/plot.svg`} width="446" height="216" alt={plot} loading="lazy" />
      </Card>
    </Terminal>
  );
}
