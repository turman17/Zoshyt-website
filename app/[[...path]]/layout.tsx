import { allRoutes, resolveRoute, type RouteParams } from '@/app/content/routing';
import { baseMetadata, baseViewport } from '@/app/seo/metadata';
import RootDocument from '@/components/site/RootDocument';

export const dynamicParams = false;
export const generateStaticParams = allRoutes;
export const metadata = baseMetadata;
export const viewport = baseViewport;

export default async function Layout({ children, params }: { children: React.ReactNode; params: RouteParams }) {
  const { locale } = await resolveRoute(params);
  return <RootDocument locale={locale}>{children}</RootDocument>;
}
