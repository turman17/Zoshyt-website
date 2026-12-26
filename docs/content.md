# Content format

One folder per language: `content/{en,uk,de,es,fr,pt-BR,ja,ko,zh-CN}/`. English is the source.

| File | Page |
|---|---|
| `site.json` | home page, menu, footer, buttons, names for screen readers |
| `docs/<slug>.md`, `guides/<slug>.md`, `articles/<slug>.md` | `/docs/<slug>/` and so on |
| `articles/index.md` | `/articles/`: intro only, the list is added by the page |

`content/shared.json` holds commands and terminal output, the same for all languages: do not translate it.

Each Markdown file starts like this, then comes the direct answer. The h1 is not repeated in the text:
```md
---
title: Install Zoshyt on macOS or Linux
description: 50 to 155 characters for search results (at least 25 in ja, ko, zh-CN).
h1: Install Zoshyt
updated: 2026-12-26
---
```
- `title` has at most 60 characters. A colon inside a value is fine, quotes are not needed.
- Use `##`, `###`, paragraphs, lists, tables, quotes, `**bold**`, `*italic*`, `` `code` ``, links, and code blocks with a
  language (`sh`, `md`, `python`). HTML and `---` lines stop the build.
- Tables: the first column names the row. An empty first heading is allowed.
- Links to our pages: `/docs/install/` or `/docs/install/#update-and-remove`, without language or base path.
- Guides and articles must have `## Questions` with a `###` for each question: it also goes to search engines.

## Pictures
Every guide and article has 2 or 3, each showing something the text explains there:
```md
![What the picture shows, for people who cannot see it](/images/<page>/<words-people-search-for>.webp "Caption, may hold `code`")
```
- Alone in a paragraph, always with a text and a caption. No `"` and no link inside the caption, no `]` inside the text.
- Files lie in `public/images/<page>/`, under 80 KB: `.svg` for drawings (their `width` and `height` count), `.webp` for
  pictures of the pane, twice as large as they appear. A missing file, text or caption stops the build.
- Pictures are the same in all languages: only few words in them, and only real results, nothing private.
- The build adds the size, the base path and lazy loading, and puts them into the sitemap, the structured data and the
  Markdown version.

## Translations
- Pictures: same file at the same place, text and caption translated.
- Keep the same headings in the same order and level. Their anchors come from the English file, so a link with `#`
  is the same in all languages.
- `site.json`: same keys, same number of list items, only values translated. `labels` are the short names of pages.
  Inline Markdown works in `home`: `facts`, the texts of `watch`, `tests`, `notebook`, and the answers.
  `\n` in `home.end.title` is a line break.
- Commands, file names and code stay as they are.
- `app/content/fallback.ts`: while it is `true`, missing files show English. Set it to `false` when all languages are
  there. In CI a missing file always fails.

Check with `scripts/verify.sh`: it tests lengths, headings, links and keys.
