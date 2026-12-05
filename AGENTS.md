# AGENTS.md — repo working notes

Audience: AI agents and future maintainers. Read this first.
Status: overhaul implemented; the Pages source switch and first Actions deploy are pending.
Budget: 120 lines, 100 chars/line.

## Read order

1. [audit](dev-docs/audit.md) — pre-overhaul snapshot and rationale.
2. [architecture](dev-docs/architecture.md) — modules and visual engines.
3. [design system](dev-docs/design-system.md) — tokens, components, styling rules.
4. [content](dev-docs/content.md) — CMS, data model, CV/PDF pipeline.
5. [roadmap](dev-docs/roadmap.md) — phases, decisions, remaining work.

## Repo facts

- GitHub user site: <https://srsergiorodriguez.github.io/>.
- Svelte 5 / SvelteKit 3 / TypeScript / Vite 8 / `adapter-static`.
- `npm run build` writes `build/`. `docs/` is the old committed build and a temporary
  live fallback; never edit it by hand and do not delete it before the first Actions deploy.
- Content is build-time JSON in `src/content/`; the CMS is `static/admin/`.
- CV is data-first; PDFs are generated into `build/cv/` by Playwright, never committed.
- CI is `.github/workflows/deploy.yml`; Pages source must be **GitHub Actions**.

## Commands

```sh
npm ci
npm run dev        # Vite dev server
npm run check      # svelte-check + CMS config
npm run lint       # Prettier --check
npm run build      # static output in build/
npm run preview    # preview build
npm run cv:pdf     # write build/cv/cv-{es,en}.pdf
npm run build:all  # build + cv:pdf
```

## Hard rules

- No inline appearance styles: no `style=`, no `element.style.*`, no D3 `.style()`.
  Geometry may use SVG attributes or derived CSS variables.
- Use semantic tokens for color, type, space, motion and z-index. No raw hex/px in
  component CSS. Do not add fonts without a design decision.
- Svelte 5 runes only: `$state`, `$derived`, `$props`, `$effect`. Never mutate props.
  No `export let` or reactive `$:` in components.
- Content loads at build time. No runtime CSV/fetch. Keep one JSON shape; validation
  throws with file and field on error.
- User-facing strings go through `src/lib/i18n/`. Avoid `{@html}`; the small
  `RichText` component supports `**bold**`, `[links](url)` and blank-line paragraphs.
- Navigation uses real links. No button inside an anchor. Hover is an enhancement;
  keyboard/focus must expose the same state.
- Decorative layers are `aria-hidden` and `pointer-events:none`.
- Respect `prefers-reduced-motion`; no essential information only in motion.
- 3D/WebGL stays behind a lazy skin and a fallback; no 3D dependency in `ui/` or `content/`.
- Docs: ≤120 lines/file, ≤100 chars/line. Update them with the code.
- `src/content/` is Prettier-ignored because Sveltia owns its JSON formatting.

## Structure

```text
src/lib/content/  schema.ts, loaders.ts, query.ts
src/lib/design/   tokens.css, reset.css, base.css, print.css
src/lib/ui/       Button, SelectField, FilterBar, AcademicList, EntryGallery,
                  CollectionPage, MediaFrame, RichText, CVView
src/lib/layout/   PageShell, SiteHeader, SiteNav, LanguageSwitch, Ribbon, Footer
src/lib/i18n/     locales.ts, dictionaries/{es,en}.ts, t(), formatDate()
src/lib/visual/   GridBackground, patterns.ts, Portrait2D, facet.svelte.ts
src/lib/skins/    registry.ts, ambient.ts (3D groundwork)
src/lib/seo/      Seo.svelte
src/lib/site/     sections.ts, site.ts
src/content/      academic/, code/, comics/, music/, cv/cv.json, site/site.json
src/routes/       [[lang]]/..., [[lang]]/cv/print/+page@.svelte
static/admin/     Sveltia index.html + config.yml
static/media/     CMS media, one folder per entry
scripts/          build-cv.mjs, validate-cms.mjs
```

Default locale `es` is unprefixed; English is `/en/...`. The portrait is the hero on
`/` and a compact header portrait on section routes. The route is the base facet;
hover/focus previews another.

## New content sections

- New gallery subsection: add the category to the schema enum, dictionary and CMS
  options; `CollectionPage` renders the new group with no route or layout changes.
- New top-level section: add a schema + loader, a route, a `sections.ts` entry, a nav
  label and paths in `prerender.entries`. A list section still needs a list component
  like `AcademicList`; shell, intro, filtering and media primitives are reusable.

## Work loop

1. Read the relevant doc and every file you will touch.
2. Make the smallest coherent change; keep one concern per commit.
3. Run `npm run check`, `npm run lint`, `npm run build`.
4. If you add a route, add its paths to `prerender.entries` in `vite.config.ts`.
5. Inspect 390 / 768 / 1440 widths, both locales, keyboard nav and reduced motion.
6. If content or the CMS changed, edit through `/admin/` or validate JSON against
   `src/lib/content/schema.ts`; rebuild.
7. Update docs or roadmap when a contract or decision changes.

## Definition of done

- `check`, `lint` and `build` pass; no console errors.
- No inline styles or untokenized values.
- Content validated; no runtime content fetch added.
- Both locales render; `lang` is correct; language links keep the path.
- Keyboard/focus parity; images have alt; decorative SVGs are hidden.
- At 390 px: no horizontal scroll; nav, header portrait and CV fit.
- CV PDFs are Letter size and regenerate with `npm run build:all`.
