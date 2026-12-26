# Zoshyt website
Static site for [zoshyt](https://github.com/turman17/zoshyt). Spec: `docs/specs/website.md`; plan: `docs/plans/website.md`.

- Next.js static export, TypeScript, npm. Ask before adding a dependency that ships to the browser.
- Texts live in `content/<locale>/`; code holds no visible text. Every claim comes from the zoshyt README or a dated source.
- Site address and base path live in one file.
- No trackers, cookies or requests to other hosts from a visitor's browser.
- Run `scripts/verify.sh` before saying done. Never commit on `main`; Conventional Commits, no AI attribution.
- Nothing private of the author on the site or in the repo.
