import { readFileSync } from 'node:fs';
import { getSite } from '@/app/content';
import type { Locale } from '@/app/i18n/locales';
import { REPO_URL } from '@/app/site';

/** Read by scripts/stars.mjs before the build; null while there are none. `next dev` works without the file. */
function readStars(): number | null {
  try {
    return JSON.parse(readFileSync('.generated/stars.json', 'utf8')).stars;
  } catch {
    return null;
  }
}

export default function StarLink({ locale }: { locale: Locale }) {
  const stars = readStars();
  return (
    <a href={REPO_URL} rel="noopener">
      {getSite(locale).nav.star}
      {stars ? <span> {stars.toLocaleString(locale)}</span> : null}
    </a>
  );
}
