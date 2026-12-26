import { getSite } from '@/app/content';
import { localeHref, type Locale } from '@/app/i18n/locales';

type Props = {
  locale: Locale;
  path: string;
  /** The page we are on. */
  current?: string;
  /** We are in the part of the site that this link leads to. */
  inside?: boolean;
  className?: string;
  children?: React.ReactNode;
};

/** Link to a page of the site with its short name. */
export default function PageLink({ locale, path, current, inside, className, children }: Props) {
  const { labels } = getSite(locale);
  return (
    <a className={className} href={localeHref(locale, `/${path}`)} aria-current={path === current ? 'page' : inside ? 'true' : undefined}>
      {children ?? labels[path as keyof typeof labels]}
    </a>
  );
}
