# Content, CMS, CV

Status: Sveltia -> repo JSON -> build-time loaders. Runtime CSV fetch is legacy.
Budget: 120 lines, 100 chars/line.

## Source layout

```text
src/content/{academic,code,comics,music}/<slug>.json
src/content/cv/cv.json
src/content/site/site.json
static/media/<collection>/<slug>/<file>
```

## Collections

| Collection | Key fields | Public surface |
| --- | --- | --- |
| `academic` | title, year, type, venue, language, doi/url, authors, topics | `/academic` |
| `code` | title, category, year, summary, url, repo, media, topics | `/code` |
| `comics` | title, category, year, summary, url, media | `/comics` |
| `music` | title, category, year, summary, url, repo, media | `/music` |
| `cv` | basics, education, positions, teaching, talks, awards, service | `/cv`, `/cv/print` |
| `site` | nav labels, intros, social links, SEO defaults | shell, metadata |

`type`, `category` and `language` are closed enums; `topics` is a list of normalized
strings. Future collections need a page, a schema and a CMS block before they exist.

## Entry shape

```json
{
  "es": { "title": "…", "summary": "…", "alt": "…", "year": 2025,
          "type": "chapter", "topics": ["digital humanities"], "doi": "https://doi.org/…",
          "media": { "src": "/media/academic/x/cover.webp", "width": 1200, "height": 800 } },
  "en": { "title": "…", "summary": "…", "alt": "…" }
}
```

`single_file` stores every field under `es`/`en`; `sync` keeps shared fields identical.
The loader picks the active locale and falls back to `es`.

## Sveltia setup (this repo and future projects)

1. `static/admin/index.html` loads the unpinned CMS script from unpkg: a static file,
   not a SvelteKit route, with `noindex`. No CSS link, no `type=module`.
2. Backend `github`, `repo: srsergiorodriguez/srsergiorodriguez.github.io`, `branch: main`.
   For a solo site use the PAT quick start: no OAuth worker, no `base_url`. Add
   `base_url` only when switching to Sveltia CMS Authenticator.
3. `static/admin/config.yml` starts with the schema comment. Media: `media_folder: static/media`,
   `public_folder: /media`; one folder per entry, alt required.
4. i18n: `structure: single_file`, `locales: [es, en]`, `default_locale: es`. Translatable
   fields use `i18n: true`; year, links, media and topics use `sync`.
5. Collections map to the table above. Set `preview_path` to the local route.
6. Local: `npm run dev`, open `http://localhost:5173/admin/index.html` in Chromium,
   choose “Work with Local Repository”, select the repo root. Remote:
   `https://srsergiorodriguez.github.io/admin/` after PAT sign-in.
7. Validate `config.yml` in CI.

## Build-time loading

```ts
const files = import.meta.glob('/src/content/academic/*.json', { eager: true });
```

- Parse every entry with the schema; throw with file and field on error.
- Sort by year desc, then `order`, then title; filtering is pure (`query.ts`). Expose
  resolved entries; no fetch, loading state or spinner.

## CSV migration

| Today | Target |
| --- | --- |
| `name_en`, `name_es` | `en.title`, `es.title` |
| `info_Español`, `info_English` | `es.summary`, `en.summary` |
| `publication`, `info`, `doi` | `venue`, `notes`, `doi` |
| `topic` comma string | `topics` array |
| `cat` | `category` enum |
| `img` relative path | `media.src` under `/media/...` |
| `date` year/string | `year` number |
| duplicate `¡Zine!` entry | one `comics` entry, linked from code if needed |

Fill the four missing English academic titles, normalize language codes, remove the
duplicate `portfolio` translation key, and add alt text.

## CV data and PDF

```text
cv.json -> /cv (HTML) -> /cv/print (Letter print CSS) -> Playwright -> build/cv/cv-{es,en}.pdf
```

- `cv.json`: `headline`, `contact`, `updated`, `education[]`, `teaching[]`, `publications[]`
  (relations to `academic` or embedded snapshots), `talks[]`, `awards[]`, `service[]`,
  `skills[]`, `languages[]`.
- `/cv` renders the same data as the PDF, so mobile users never get a PDF viewer.
  `/cv/print` is print-only: US Letter, 0.55 in margins, no grid, page breaks, visible links,
  `document.title` as PDF title.
- `scripts/build-cv.mjs` serves `build/`, launches Chromium, waits for
  `document.fonts.ready`, prints both locales to stable filenames.
- `npm run build:all` runs `build` then `cv:pdf`; CI installs Chromium and uploads
  `build/`. PDFs are generated, never committed. Fallback: “Print” calls `window.print()`;
  hide the PDF link if missing. If print quality falls short, evaluate Typst.

## Media and security

- Prefer WebP/AVIF for stills and MP4/WebM for motion; GIF only as fallback. Store
  width, height and alt; lazy-load below the fold; lowercase hyphenated names.
- No secrets in the repo or `config.yml`; PATs stay in the editor's browser storage.
  Fine-grained PAT: contents read/write, pull requests read/write if needed.
- CMS content is trusted-ish, not safe: sanitize rich text and avoid `{@html}` for
  anything submitted by others. Keep `/admin/` `noindex`.

## Reuse checklist for similar projects

1. Add `static/admin/index.html` and `config.yml`; keep admin out of the app router.
2. Choose auth: PAT for solo, OAuth worker for a team.
3. Define collections and enums before creating content.
4. Add a schema, a build-time loader and a validation step.
5. Configure i18n and media folders; document naming and alt text.
6. Add deploy CI that runs validation and the build; document the editorial flow.
