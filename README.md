# Zoshyt website

The site of [zoshyt](https://github.com/turman17/zoshyt): 13 pages in 9 languages, a static export of Next.js.

```sh
npm ci
npm run dev          # http://localhost:3000/Zoshyt-website/
scripts/verify.sh    # types, build, tests; needs Google Chrome and Node 22.18+
npm start            # serves the built out/ on PORT, or 3005
```

- Texts: `content/`, format in [docs/content.md](docs/content.md).
- Address and base path: `app/site.ts`. List of pages: `app/content/pages.ts`.
- `npm run build` reads the star count, draws the share pictures that changed (`public/og/`, not in git), exports
  `out/` and adds the Markdown version of each page, `llms.txt` and `llms-full.txt`.
- `.github/workflows/deploy.yml` tests and deploys `main`, and rebuilds it once a day for the star count.
  GitHub switches the daily run off after 60 days without activity in the repository, and the number then stays as it
  is. To switch it on again: Actions → Deploy to GitHub Pages → Enable workflow, or `gh workflow enable deploy.yml`,
  then `gh workflow run deploy.yml` for a new number at once.
