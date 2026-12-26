import { LOCALES, LOCALE_NAMES, localeUrl, type Locale } from '../i18n/locales.ts';
import { LICENSE_URL, REPO_URL, SITE_NAME, SITE_URL } from '../site.ts';
import { getArticle, getShared, getSite, inlineText } from './index.ts';
import { PAGES, markdownPath, pagesOf, type Page } from './pages.ts';

/** The Markdown versions of the pages and the llms files, written into out/ by scripts/write-text.mjs. */

/** Pictures are the same for all languages, so their addresses have none. */
const absolute = (text: string, locale: Locale) =>
  text.replace(/\]\(\/([^)]*)\)/g, (_, path) => `](${path.startsWith('images/') ? `${SITE_URL}${path}` : localeUrl(locale, path)})`);
const code = (text: string, lang = 'sh') => {
  const fence = text.includes('```') ? '````' : '```';
  return `${fence}${lang}\n${text}\n${fence}`;
};
const link = (locale: Locale, page: Page) => {
  const { h1, description } = getArticle(locale, page);
  return `- [${h1}](${localeUrl(locale, page.path)}): ${description}`;
};

function homeMarkdown(locale: Locale): string {
  const { home, footer } = getSite(locale);
  const { install, watch, plugin, agentFile, agentText } = getShared();
  const named = ({ name, commands }: { name: string; commands: string[] }) => `${name}:\n\n${code(commands.join('\n'))}`;
  const commands = [install.map(named).join('\n\n'), code(watch), `${named(plugin)}\n\n${agentFile}:\n\n${code(agentText, 'md')}`];
  return [
    `# ${home.hero.title}`,
    `${footer.word}: ${footer.meaning}`,
    home.hero.text,
    home.facts.map((f) => `- ${f}`).join('\n'),
    ...[home.why, home.watch, home.tests, home.notebook].map((s) => `## ${s.title}\n\n${s.text}`),
    `## ${home.steps.title}`,
    ...home.steps.items.map((s, i) => `### ${i + 1}. ${s.title}\n\n${s.text}\n\n${commands[i]}`),
    `## ${home.privacy.title}`,
    home.privacy.items.map((p) => `- **${p.name}**: ${p.text}`).join('\n'),
    `## ${home.questions.title}`,
    ...home.questions.items.map((f) => `### ${f.q}\n\n${f.a}`),
  ].join('\n\n');
}

export function pageMarkdown(locale: Locale, page: Page): string {
  const site = getSite(locale);
  const source = (updated: string) => `${localeUrl(locale, page.path)} · ${site.common.updated}: ${updated}`;
  if (page.kind === 'home') return absolute(`${homeMarkdown(locale)}\n\n${source(site.home.updated)}\n`, locale);
  const { h1, body, updated } = getArticle(locale, page);
  const lists =
    page.kind === 'list'
      ? (['guides', 'articles'] as const).map((kind) => `\n\n## ${site.list[kind]}\n\n${pagesOf(kind).map((p) => link(locale, p)).join('\n')}`).join('')
      : '';
  return absolute(`# ${h1}\n\n${source(updated)}\n\n${body}${lists}\n`, locale);
}

export function llmsIndex(): string {
  const { home, nav, list } = getSite('en');
  const mdLink = (page: Page) => {
    const { h1, description } = getArticle('en', page);
    return `- [${h1}](${SITE_URL}${markdownPath(page.path)}): ${description}`;
  };
  const section = (title: string, lines: string[]) => `## ${title}\n\n${lines.join('\n')}`;
  const [homePage, listPage] = [PAGES.find((p) => p.kind === 'home')!, PAGES.find((p) => p.kind === 'list')!];
  return `${[
    `# ${SITE_NAME}`,
    `> ${home.hero.text}`,
    home.facts.map((f) => `- ${inlineText(f)}`).join('\n'),
    `Website: ${SITE_URL}. Source: ${REPO_URL}. Licence: ${LICENSE_URL}.`,
    section(nav.install, [...getShared().install, { ...getShared().plugin, name: `${getShared().plugin.name} (plugin)` }].map((i) => `- ${i.name}: \`${i.commands.join(' && ')}\``)),
    section(nav.docs, [`- [${home.title}](${SITE_URL}${markdownPath(homePage.path)}): ${home.description}`, ...pagesOf('docs').map(mdLink)]),
    section(list.guides, pagesOf('guides').map(mdLink)),
    section(list.articles, pagesOf('articles').map(mdLink)),
    section('Optional', [
      mdLink(listPage),
      `- [All English pages in one file](${SITE_URL}llms-full.txt)`,
      ...LOCALES.slice(1).map((l) => `- [${LOCALE_NAMES[l]}](${localeUrl(l, '')})`),
    ]),
  ].join('\n\n')}\n`;
}

export const llmsFull = () => PAGES.map((p) => pageMarkdown('en', p)).join('\n---\n\n');
