import type { Locale } from '@/app/i18n/locales';
import { BASE_PATH } from '@/app/site';

/**
 * The site's fonts, subsets in public/fonts. The rules are here and not in globals.css, because their
 * addresses need the base path. Headings use one weight of the serif, 500. Each "Fallback" is a system font
 * with the measures of the real one, so that nothing moves when the real one arrives.
 */
const LATIN =
  'U+20-7E,U+A0-FF,U+131,U+152-153,U+2BC,U+2C6,U+2DA,U+2DC,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2039-203A,U+20AC,U+2122,U+2190-2193,U+2212';
const CYRILLIC = 'U+401-40C,U+40E-44F,U+451-45C,U+45E-45F,U+490-491,U+2116';
const FAMILIES = [
  { name: 'Source Serif 4', file: 'serif', weight: '500', latin: LATIN, cyrillic: CYRILLIC, local: 'Georgia', adjust: 95.8, ascent: 108.2, descent: 35 },
  { name: 'Onest', file: 'onest', weight: '400 600', latin: LATIN, cyrillic: CYRILLIC, local: 'Arial', adjust: 105.4, ascent: 92, descent: 28.9 },
  // The З of the wordmark is in the Latin file, so that the menu needs only that one
  { name: 'JetBrains Mono', file: 'mono', weight: '400 600', latin: `${LATIN},U+417,U+2318`, cyrillic: CYRILLIC.replace('U+40E-44F', 'U+40E-416,U+418-44F'), local: 'Courier New', adjust: 100, ascent: 102, descent: 30 },
] as const;

const url = (file: string) => `${BASE_PATH}/fonts/${file}.woff2`;
const css = FAMILIES.map(
  ({ name, file, weight, local, adjust, ascent, descent, ...ranges }) =>
    (['latin', 'cyrillic'] as const)
      .map((s) => `@font-face{font-family:"${name}";font-weight:${weight};font-display:swap;src:url(${url(`${file}-${s}`)}) format("woff2");unicode-range:${ranges[s]}}`)
      .join('') +
    `@font-face{font-family:"${name} Fallback";src:local("${local}");size-adjust:${adjust}%;ascent-override:${ascent}%;descent-override:${descent}%;line-gap-override:0%}`,
).join('');

/** Goes into <head>. Preloads the two files that the first view needs. */
export default function Fonts({ locale }: { locale: Locale }) {
  const script = locale === 'uk' ? 'cyrillic' : 'latin';
  return (
    <>
      {['onest', 'serif'].map((file) => (
        <link key={file} rel="preload" as="font" type="font/woff2" href={url(`${file}-${script}`)} crossOrigin="anonymous" />
      ))}
      <style dangerouslySetInnerHTML={{ __html: css }} />
    </>
  );
}
