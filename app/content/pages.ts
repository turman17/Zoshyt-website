/** Every page once, for all languages. `path` is relative to the language's root; '' is the home page. */
export type Page = { path: string; kind: 'home' | 'docs' | 'guides' | 'articles' | 'list' };

const DOCS = ['install', 'watch', 'notebook', 'tell-your-agent'];
const GUIDES = ['images-in-claude-code', 'jupyter-in-the-terminal', 'mermaid-in-the-terminal', 'test-results-beside-your-agent'];
const ARTICLES = ['terminals-that-show-images', 'data-analysis-with-claude-code', 'follow-what-your-coding-agent-does'];

export const PAGES: Page[] = [
  { path: '', kind: 'home' },
  ...DOCS.map((s): Page => ({ path: `docs/${s}/`, kind: 'docs' })),
  { path: 'articles/', kind: 'list' },
  ...GUIDES.map((s): Page => ({ path: `guides/${s}/`, kind: 'guides' })),
  ...ARTICLES.map((s): Page => ({ path: `articles/${s}/`, kind: 'articles' })),
];

export const pagesOf = (kind: Page['kind']) => PAGES.filter((p) => p.kind === kind);

/** 'docs/install/' → 'docs-install': the name of the page's share picture. */
export const pageName = (path: string) => path.replace(/\/$/, '').replace(/\//g, '-') || 'home';

/** 'docs/install/' → 'docs/install.md': where the page's Markdown version is served. */
export const markdownPath = (path: string) => (path ? `${path.replace(/\/$/, '')}.md` : 'index.md');

/** The text file of a page inside content/<locale>/. */
export const sourceFile = ({ path, kind }: Page) =>
  kind === 'home' ? 'site.json' : kind === 'list' ? `${path}index.md` : `${path.replace(/\/$/, '')}.md`;
