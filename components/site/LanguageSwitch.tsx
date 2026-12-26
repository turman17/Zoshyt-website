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
    <details className="language" data-menu="language">
      <summary aria-label={`${getSite(locale).nav.language}: ${LOCALE_NAMES[locale]}`}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM1.5 8h13M8 1.5c-4.4 4-4.4 9 0 13 4.4-4 4.4-9 0-13z" />
        </svg>
        <span>{LOCALE_NAMES[locale]}</span>
      </summary>
      <LanguageLinks locale={locale} path={path} />
    </details>
  );
}
