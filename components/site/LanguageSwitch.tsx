import { getSite } from '@/app/content';
import { LOCALES, LOCALE_NAMES, localeHref, type Locale } from '@/app/i18n/locales';

/** The same page in every language. */
export function LanguageLinks({ locale, path }: { locale: Locale; path: string }) {
  return (
    <ul>
      {LOCALES.map((l) => (
        <li key={l}>
          <a href={localeHref(l, `/${path}`)} hrefLang={l} lang={l} aria-current={l === locale ? 'true' : undefined}>
            {LOCALE_NAMES[l]}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function LanguageSwitch({ locale, path }: { locale: Locale; path: string }) {
  return (
    <details data-menu="language">
      <summary aria-label={`${getSite(locale).nav.language}: ${LOCALE_NAMES[locale]}`}>{LOCALE_NAMES[locale]}</summary>
      <LanguageLinks locale={locale} path={path} />
    </details>
  );
}
