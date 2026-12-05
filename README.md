# srsergiorodriguez.github.io

Portfolio of Sergio Rodríguez Gómez: academic work, code + art, comics and CV.
Live at <https://srsergiorodriguez.github.io/>.

Doc budget: 60 lines, 100 chars/line.

## Stack

Svelte 5 and SvelteKit 3 with TypeScript, Vite, `adapter-static`, a token-based CSS
system, build-time JSON content, Sveltia CMS, and Playwright-generated CV PDFs.

## Status

The overhaul is implemented in the working tree. Deployment still needs the GitHub
Pages source switched from the old `docs/` folder to GitHub Actions. Until that first
Actions deploy is verified, `docs/` remains the live fallback and must not be deleted.

## Commands

```sh
npm ci
npm run dev        # http://localhost:5173
npm run check      # svelte-check + CMS config
npm run lint       # prettier --check
npm run build      # static output in build/
npm run cv:pdf     # Letter-size PDFs into build/cv/
npm run build:all  # build + cv:pdf, the CI path
```

## Content

- Edit content at `/admin/` (Sveltia) or directly in `src/content/`.
- Local CMS: run `npm run dev`, open `http://localhost:5173/admin/index.html`,
  choose “Work with Local Repository”, then select the repo root.
- Media lives in `static/media/`; public paths start with `/media/`.
- The CMS uses the GitHub backend with a personal access token; no OAuth worker.
- The CV is data-first: `src/content/cv/cv.json` renders short/long `/cv` views and
  `/cv/print/{short,long}`.

## Deploy

`.github/workflows/deploy.yml` runs check, lint, build, CV PDF generation and uploads
`build/` as a Pages artifact. Set **Settings → Pages → Source** to **GitHub Actions**
once, then merge to `main`. After the first successful deploy, remove `docs/`.

## Documentation

- [Working notes / rules](AGENTS.md)
- [Audit](dev-docs/audit.md)
- [Architecture](dev-docs/architecture.md)
- [Design system](dev-docs/design-system.md)
- [Content, CMS and CV](dev-docs/content.md)
- [Roadmap](dev-docs/roadmap.md)
