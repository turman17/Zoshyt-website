import type { MetadataRoute } from 'next';
import { SITE_URL } from './site';

export const dynamic = 'force-static';

// Crawlers read robots.txt only at a domain's root, so this one counts once the site has its own domain.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}sitemap.xml` };
}
