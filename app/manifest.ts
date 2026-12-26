import type { MetadataRoute } from 'next';
import { getSite } from './content';
import { BASE_PATH, SITE_NAME, THEME_COLOR_LIGHT } from './site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: getSite('en').home.hero.title,
    start_url: `${BASE_PATH}/`,
    scope: `${BASE_PATH}/`,
    display: 'browser',
    background_color: THEME_COLOR_LIGHT,
    theme_color: THEME_COLOR_LIGHT,
    icons: [192, 512].map((n) => ({ src: `${BASE_PATH}/assets/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })),
  };
}
