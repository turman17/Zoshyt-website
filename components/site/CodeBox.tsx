import { Fragment } from 'react';
import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import CopyButton from './CopyButton';

/** A block of code with a copy button. `prompt` puts a ">" before each line, which is not copied. */
export default function CodeBox({ locale, code, lang, prompt }: { locale: Locale; code: string; lang?: string; prompt?: boolean }) {
  const { copy, copied, copyFallback, code: name } = getSite(locale).common;
  return (
    <div className="code" data-code={lang ?? ''}>
      {/* Wide code scrolls sideways, so the keyboard must reach it */}
      <pre tabIndex={0} role="region" aria-label={name}>
        <code>{prompt ? code.split('\n').map((line, i) => <Fragment key={i}>{i > 0 && '\n'}<span className="prompt">{line}</span></Fragment>) : code}</code>
      </pre>
      <CopyButton labels={{ copy, copied, copyFallback }} />
    </div>
  );
}
