import { getShared, getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import CodeBox from '@/components/site/CodeBox';
import Tabs from './Tabs';

export default function Steps({ locale }: { locale: Locale }) {
  const { title, items } = getSite(locale).home.steps;
  const { install, watch, agentText } = getShared();
  const code = [
    <Tabs
      key="install"
      label={items[0].title}
      tabs={install.map(({ name, commands }) => ({ name, panel: <CodeBox locale={locale} code={commands.join('\n')} lang="sh" prompt /> }))}
    />,
    <CodeBox key="watch" locale={locale} code={watch} lang="sh" prompt />,
    <CodeBox key="agent" locale={locale} code={agentText} lang="md" />,
  ];
  return (
    <section id="start" className="steps">
      <h2>{title}</h2>
      <ol>
        {items.map((step, i) => (
          <li key={step.title} className="rise">
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            {code[i]}
          </li>
        ))}
      </ol>
    </section>
  );
}
