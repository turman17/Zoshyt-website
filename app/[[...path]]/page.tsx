import { resolveRoute, type RouteParams } from '@/app/content/routing';
import { pageNodes } from '@/app/seo/jsonld';
import { pageMetadata } from '@/app/seo/metadata';
import ArticlePage from '@/components/article/ArticlePage';
import HomePage from '@/components/home/HomePage';
import JsonLd from '@/components/site/JsonLd';
import PageShell from '@/components/site/PageShell';

export async function generateMetadata({ params }: { params: RouteParams }) {
  const { locale, page } = await resolveRoute(params);
  return pageMetadata(locale, page);
}

export default async function SitePage({ params }: { params: RouteParams }) {
  const { locale, page } = await resolveRoute(params);
  return (
    <PageShell locale={locale} path={page.path}>
      <JsonLd nodes={pageNodes(locale, page)} />
      {page.kind === 'home' ? <HomePage locale={locale} /> : <ArticlePage locale={locale} page={page} />}
    </PageShell>
  );
}
