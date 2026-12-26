import { getArticle, getSite, inlineText, questionsOf } from '@/app/content';
import { imageUrls } from '@/app/content/images';
import { pagesOf, type Page } from '@/app/content/pages';
import { localeUrl, type Locale } from '@/app/i18n/locales';
import { BASE_PATH, FILM, LICENSE_URL, ORIGIN, RELEASES_URL, REPO_URL, SITE_NAME, SITE_URL } from '@/app/site';
import { ogImageUrl } from './metadata';

type Node = Record<string, unknown>;

const ORGANIZATION = { '@type': 'Organization', '@id': `${SITE_URL}#organization`, name: SITE_NAME, url: SITE_URL };
const APP_ID = `${SITE_URL}#app`;
const asset = (path: string) => `${ORIGIN}${BASE_PATH}${path}`;

const faqPage = (questions: { q: string; a: string }[]): Node => ({
  '@type': 'FAQPage',
  mainEntity: questions.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

function homeNodes(locale: Locale): Node[] {
  const { home } = getSite(locale);
  return [
    { ...ORGANIZATION, logo: asset('/assets/icon-512.png'), sameAs: [REPO_URL] },
    {
      '@type': 'SoftwareApplication',
      '@id': APP_ID,
      name: SITE_NAME,
      description: home.hero.text,
      url: localeUrl(locale, ''),
      image: asset('/assets/icon-512.png'),
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'macOS, Linux',
      license: LICENSE_URL,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      downloadUrl: RELEASES_URL,
      sameAs: REPO_URL,
      inLanguage: locale,
      publisher: { '@id': ORGANIZATION['@id'] },
    },
    {
      '@type': 'VideoObject',
      name: home.hero.film,
      description: home.hero.text,
      thumbnailUrl: asset(FILM.poster),
      contentUrl: asset(FILM.src),
      uploadDate: `${FILM.uploadDate}T00:00:00Z`,
      duration: FILM.duration,
    },
    faqPage(home.questions.items.map(({ q, a }) => ({ q, a: inlineText(a) }))),
  ];
}

/** Home › Guides and articles › this page; docs sit directly under the home page. */
export function breadcrumbs(locale: Locale, page: Page): { name: string; path: string }[] {
  const { labels } = getSite(locale);
  const paths = page.kind === 'guides' || page.kind === 'articles' ? ['', 'articles/', page.path] : ['', page.path];
  return paths.map((path) => ({ name: labels[path as keyof typeof labels], path }));
}

export function pageNodes(locale: Locale, page: Page): Node[] {
  if (page.kind === 'home') return homeNodes(locale);
  const article = getArticle(locale, page);
  const url = localeUrl(locale, page.path);
  const crumbs: Node = {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs(locale, page).map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: localeUrl(locale, path),
    })),
  };
  const common = { url, description: article.description, dateModified: article.updated, inLanguage: locale };
  if (page.kind === 'list') {
    const items = [...pagesOf('guides'), ...pagesOf('articles')];
    const itemListElement = items.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: getArticle(locale, p).h1,
      url: localeUrl(locale, p.path),
    }));
    return [crumbs, { '@type': 'CollectionPage', name: article.h1, ...common, mainEntity: { '@type': 'ItemList', itemListElement } }];
  }
  const questions = questionsOf(article);
  return [
    crumbs,
    {
      '@type': 'TechArticle',
      headline: article.h1,
      ...common,
      mainEntityOfPage: url,
      image: [ogImageUrl(locale, page), ...imageUrls(article).slice(0, 1)],
      author: ORGANIZATION,
      publisher: ORGANIZATION,
      about: { '@type': 'SoftwareApplication', '@id': APP_ID, name: SITE_NAME, url: SITE_URL },
    },
    ...(questions.length ? [faqPage(questions)] : []),
  ];
}
