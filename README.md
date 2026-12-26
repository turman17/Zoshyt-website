# Zoshyt website

The site of [zoshyt](https://github.com/turman17/zoshyt): 13 pages in 9 languages, a static export of Next.js.

```sh
npm ci
npm run dev          # http://localhost:3000/
scripts/verify.sh    # types, build, tests; needs Google Chrome and Node 22.18+
npm start            # serves the built out/ on PORT, or 3005
```

- Texts: `content/`, format in [docs/content.md](docs/content.md).
- Address and base path: `app/site.ts`. List of pages: `app/content/pages.ts`.
- `npm run build` reads the star count, draws the share pictures that changed (`public/og/`, not in git), exports
  `out/` and adds the Markdown version of each page, `llms.txt` and `llms-full.txt`.
- `.github/workflows/check.yml` runs all checks for `main` and pull requests. It does not deploy.
- Deploy: `scripts/deploy.sh <ssh host>` runs the checks and starts this commit in a container on the server
  (`deploy/`). The star count is the one of that moment, so deploy again for a new number.
