import type { Metadata } from 'next';
import { getSite } from '@/app/content';
import { DEFAULT_LOCALE, localeHref } from '@/app/i18n/locales';
import { baseMetadata, baseViewport } from '@/app/seo/metadata';
import PageShell from '@/components/site/PageShell';
import RootDocument from '@/components/site/RootDocument';

const { title, text, back } = getSite(DEFAULT_LOCALE).notFound;

export const metadata: Metadata = { ...baseMetadata, title, robots: { index: false, follow: false } };
export const viewport = baseViewport;

export default function NotFound() {
  return (
    <RootDocument locale={DEFAULT_LOCALE}>
      <PageShell locale={DEFAULT_LOCALE} path="">
        <div className="wrap not-found">
          <h1>{title}</h1>
          <p>{text}</p>
          <a className="btn btn-ink" href={localeHref(DEFAULT_LOCALE, '/')}>{back}</a>
        </div>
      </PageShell>
    </RootDocument>
  );
}
