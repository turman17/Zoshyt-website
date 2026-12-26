import { readFileSync } from 'node:fs';
import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import { REPO_URL } from '@/app/site';

/** Read by scripts/stars.mjs before the build; null while there are none. `next dev` works without the file. Tests give their own STARS_FILE. */
function readStars(): number | null {
  try {
    return JSON.parse(readFileSync(process.env.STARS_FILE ?? '.generated/stars.json', 'utf8')).stars;
  } catch {
    return null;
  }
}

/** `className="btn"` makes it a button. */
export default function StarLink({ locale, className = '' }: { locale: Locale; className?: string }) {
  const stars = readStars();
  return (
    <a className={`star ${className}`.trim()} href={REPO_URL} rel="noopener">
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path d="M8 1.6l1.95 4.1 4.45.6-3.25 3.1.8 4.45L8 11.7l-3.95 2.15.8-4.45L1.6 6.3l4.45-.6z" />
      </svg>
      {getSite(locale).nav.star}
      {stars ? <span> {stars.toLocaleString(locale)}</span> : null}
    </a>
  );
}
