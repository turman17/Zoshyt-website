import { getShared, getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import CodeBox from '@/components/site/CodeBox';

export default function Steps({ locale }: { locale: Locale }) {
  const { title, items } = getSite(locale).home.steps;
  const { install, watch, agentText } = getShared();
  const code = [
    install.map(({ name, commands }) => (
      <div key={name}>
        <p>{name}</p>
        <CodeBox locale={locale} code={commands.join('\n')} lang="sh" />
      </div>
    )),
    <CodeBox key="watch" locale={locale} code={watch} lang="sh" />,
    <CodeBox key="agent" locale={locale} code={agentText} lang="md" />,
  ];
  return (
    <section id="start">
      <h2>{title}</h2>
      <ol>
        {items.map((step, i) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {code[i]}
          </li>
        ))}
      </ol>
    </section>
  );
}
