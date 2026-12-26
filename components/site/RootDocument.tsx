import '@/app/globals.css';
import type { Locale } from '@/app/i18n/locales';

export default function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
