/** The site's address. An own domain is a change of these two lines (BASE_PATH = '' at a domain's root). */
export const ORIGIN = 'https://turman17.github.io';
export const BASE_PATH = '/Zoshyt-website';

export const SITE_URL = `${ORIGIN}${BASE_PATH}/`;
export const SITE_NAME = 'Zoshyt';
export const REPO_URL = 'https://github.com/turman17/zoshyt';
export const REPO_API_PATH = '/repos/turman17/zoshyt';
export const RELEASES_URL = `${REPO_URL}/releases`;
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;
/** The film with sound. */
export const FILM_URL = 'https://youtu.be/NYzOIO1IZIA';
/** The silent film of the home page, in public/. The phone versions are for windows up to 900 px. */
export const FILM = {
  src: '/assets/film.mp4',
  poster: '/assets/film-poster.webp',
  phone: { src: '/assets/film-phone.mp4', poster: '/assets/film-poster-phone.webp' },
  width: 1600,
  height: 900,
  uploadDate: '2026-12-26',
  duration: 'PT35S',
};

export const THEME_COLOR_LIGHT = '#FEF4E7';
export const THEME_COLOR_DARK = '#141414';
