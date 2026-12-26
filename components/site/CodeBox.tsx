import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import CopyButton from './CopyButton';

/** A block of code with a copy button. */
export default function CodeBox({ locale, code, lang }: { locale: Locale; code: string; lang?: string }) {
  const { copy, copied, copyFallback, code: name } = getSite(locale).common;
  return (
    <div data-code={lang ?? ''}>
      {/* Wide code scrolls sideways, so the keyboard must reach it */}
      <pre tabIndex={0} role="region" aria-label={name}>
        <code>{code}</code>
      </pre>
      <CopyButton labels={{ copy, copied, copyFallback }} />
    </div>
  );
}
