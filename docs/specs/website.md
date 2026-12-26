# Zoshyt website
Goal: a calm, professional site that gets a developer from a search or an AI answer to a running
`zoshyt watch`, in their own language.
Users / context: people who use Claude Code, Codex or another terminal agent, and data people who
work in notebooks. Many ask for images in Claude Code's terminal. Since 2.1.353
(December 2026) it shows small previews in Ghostty, kitty and iTerm2, so the texts must not say it shows none.

## Design
- The preview in `docs/plans/website.status/mock/` sets the look: warm paper, large serif headings,
  quiet sans text, few colours, thin rules, a lot of room. The level of anthropic.com, but Zoshyt's own
  identity: no Anthropic fonts, logo, pictures or wording, and nothing that suggests it is theirs.
- Fonts with Cyrillic, self-hosted: Source Serif 4, Onest, JetBrains Mono. System fonts for CJK.
- The hero is the main film, silent and looping, without a box: its background is the page's own colour.
  Around it, on squared paper that drifts slowly, plots, diagrams and a check mark draw themselves.
- The panes further down are whole and built in HTML, never cut screenshots. The test card turns from red
  to green by itself.
- Motion stays light: a pause button, a still picture for people who prefer reduced motion, a smaller
  film on phones, and the film loads after the text, so it does not slow the first view.
- GitHub stars: a "Star on GitHub" link in the menu and near the end of the home page. The number is read
  from GitHub when the site is built (rebuilt daily), never by the visitor's browser. While it is 0, or if
  GitHub does not answer, the link has no number.
- Light and dark theme; the hero stays cream in both, as the film is.

## Pages (each in en, uk, de, es, fr, pt-BR, ja, ko, zh-CN)
- `/` home: hero, why, watch, tests, notebook, three steps, privacy, questions, film.
- `/guides/images-in-claude-code/`, `/guides/jupyter-in-the-terminal/` (with euporie, netbook, nbtui
  and when to pick them), `/guides/mermaid-in-the-terminal/`, `/guides/test-results-beside-your-agent/`
- `/docs/install/`, `/docs/watch/`, `/docs/notebook/`, `/docs/tell-your-agent/`
- `/articles/` lists guides and articles ("Guides" in the menu), with three articles:
  `/articles/terminals-that-show-images/` (Kitty graphics, Sixel, iTerm2; which terminal has which),
  `/articles/data-analysis-with-claude-code/` (a worked example with a live notebook),
  `/articles/follow-what-your-coding-agent-does/` (notes, diagrams, tests; other ways to do it too).

## Texts
- Sonnet and Codex each write an English draft; the lead takes the better one per section. Then Sonnet
  translates es, pt-BR, de, fr and Codex uk, ja, ko, zh-CN, and each reviews the other's.
- Every claim comes from the zoshyt README or a dated source. No invented users, quotes or numbers.
- The home page keeps the approved wording of the preview. Its questions get full answers (6 to 8):
  images in Claude Code, which terminals, Jupyter, other agents, what is sent where, price, Windows, remove.
- Plain and short, written for the language and not word for word. Commands stay English.

## Acceptance criteria
- [ ] All 13 pages exist in 9 languages as static HTML, with all text readable without JavaScript.
- [ ] Each has its own title (≤60) and description (≤155), canonical, hreflang + x-default, share
      picture, and JSON-LD that matches the visible text (SoftwareApplication, FAQPage, TechArticle,
      BreadcrumbList, VideoObject).
- [ ] For AIs: each page starts with a direct answer; `llms.txt`, `llms-full.txt` and a Markdown
      version of every page; `robots.txt` lets search and AI crawlers in.
- [ ] Lighthouse mobile on `/` and one guide: performance ≥95, the other three 100; LCP <2 s, CLS <0.05.
- [ ] Works at 360 px, by keyboard and with a screen reader. No cookies, trackers or outside requests;
      the film loads from the site; the one with sound is a link
      to YouTube in the footer.
- [ ] Tests cover every page: tags, links, images, overflow. The README and repo link to the site.

## How to verify
- `npm test` on the built `out/`, Lighthouse, `curl` without JavaScript, screenshots of light/dark ×
  desktop/mobile seen by the user before the first deploy.

## Out of scope
- News blog, analytics, search, newsletter, live demo.

## Open questions
- None. The site starts on `turman17.github.io/Zoshyt-website/`; an own domain later is a change in one
  file. (Under a subpath, `robots.txt` and `llms.txt` are not at the place where crawlers look.)
