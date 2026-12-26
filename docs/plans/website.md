# Plan: Zoshyt website   spec: docs/specs/website.md   branch: feat/site
## Approach
Take the skeleton of Druzhe-website (Next static export, `(default)` + `[locale]` routes, typed texts,
hreflang, JSON-LD, share pictures, Playwright) and give it the design of the preview. Texts are files:
`content/<locale>/<path>.md` for docs, guides and articles, `content/<locale>/site.json` for the home page,
menu and footer; so each page has its Markdown version for free. English is written
and frozen first, then translated in two groups that check each other. Address and base path live in one
file, so that moving to an own domain is one change. Rejected: a template or Astro (the other sites
share this skeleton); a video from YouTube (cookies, outside requests).
## Tasks
- [ ] A1 (M, Opus) Skeleton: config, 9 languages, content loader and routes for 13 pages, tags, JSON-LD,
      sitemap, robots, `llms.txt`, `llms-full.txt`, a Markdown version per page, 404, tests, `scripts/verify.sh`, deploy file with a
      daily rebuild, star count read at build time.
      owns: config, app/, scripts/, tests/, .github/   verify: build + tests with stub texts
- [ ] A2 (M, Opus) Design: tokens, fonts, light/dark, nav, footer, buttons, code boxes, guide and docs
      layout.   owns: components/ (not home), app/globals.css, public/fonts   needs: A1   group: A
- [ ] B1 (M, Opus) Home page from the preview: film, drawings, rows, steps, questions; film in two
      sizes.   owns: components/home/, public/assets/   needs: A1   group: B   verify: screenshots, CLS
- [ ] C1 (M, Sonnet) English draft of all pages, and the answers on the home page.   owns: docs/plans/website.status/draft-sonnet/
- [ ] C2 (M, Codex) The same, on its own.   owns: docs/plans/website.status/draft-codex/   group: C
- [ ] C3 (S, lead) Choose per section, check every claim against the README, freeze.
      owns: content/en/   needs: A1, C1, C2
- [ ] D1 (M, Sonnet) es, pt-BR, de, fr.   owns: content/<their locales>/   needs: C3   group: D   verify: tests
- [ ] D2 (M, Codex) uk, ja, ko, zh-CN.    owns: content/<their locales>/   needs: C3   group: E   verify: tests
- [ ] D3 (S) D1 and D2 review each other's languages; each fixes its own.   needs: D1, D2
- [ ] E1 (M, Opus) SEO, AI and speed pass: claude-seo technical, schema, geo; Lighthouse; share
      pictures.   needs: A2, B1, D3   verify: the spec's numbers
- [ ] F1 (S, lead) Code review and Codex review, screenshots to the user. Then, each after a yes:
      public repo `Zoshyt-website`, deploy, link from the zoshyt README and repo page.
## Workers
At most 3 at a time, in Herdr panes: first A1 with C1 and C2; then A2 and B1; then D1 and D2.
## Risks
- Film against speed: the text is the largest first paint; the film loads after it, smaller on phones.
- Translations: the user reads Ukrainian; the others are checked only by the second model.
- Comparisons with other tools: only from their own docs, with a date.
