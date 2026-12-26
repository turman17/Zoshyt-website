import '@/app/globals.css';
import type { Locale } from '@/app/i18n/locales';
import Fonts from './Fonts';

export default function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale}>
      <head>
        <Fonts locale={locale} />
      </head>
      <body>{children}</body>
    </html>
  );
}
