// After `next build`: writes the Markdown version of every page, llms.txt, llms-full.txt and the star count into out/.
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { llmsFull, llmsIndex, pageMarkdown } from '../app/content/markdown.ts';
import { PAGES, markdownPath } from '../app/content/pages.ts';
import { LOCALES, localePath } from '../app/i18n/locales.ts';

const files = { 'llms.txt': llmsIndex(), 'llms-full.txt': llmsFull() };
for (const locale of LOCALES) for (const page of PAGES) files[localePath(locale, markdownPath(page.path))] = pageMarkdown(locale, page);
for (const [name, text] of Object.entries(files)) {
  const file = join('out', name);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}
// The server renews this one: deploy/stars.sh
copyFileSync('.generated/stars.json', 'out/stars.json');
console.log(`text: ${Object.keys(files).length} files`);
