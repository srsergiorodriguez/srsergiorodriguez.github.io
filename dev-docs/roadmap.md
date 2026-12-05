# Roadmap

Status: Phases 1–5 implemented; Phase 6 groundwork only. First Actions deploy pending.
Budget: 120 lines, 100 chars/line.

## Decisions

| ID | Decision | Recommendation |
| --- | --- | --- |
| D1 | Toolchain | Fresh SvelteKit 3 + Svelte 5 scaffold; port ~1,400 lines. Fallback: Kit 2.70. |
| D2 | Deployment | Actions workflow added; switch Pages source to GitHub Actions. |
| D3 | Locales | Default `es` unprefixed; English under `/en/...`; no query-param locale. |
| D4 | Language | TypeScript for `lib/` and content schemas; components typed. |
| D5 | CV PDF | HTML print route + Playwright, US Letter; Typst only as fallback. |
| D6 | 3D | Threlte/Three behind an opt-in skin, lazy-loaded; no models yet. |
| D7 | Portrait | Done: hero on home, compact header portrait on sections. |

## Phase 0 — baseline and spike (1 day)

- Capture current renders at 390 / 768 / 1440 for all five routes.
- Spike: fresh Kit 3 + adapter-static, deploy a hello page to Pages, add Sveltia.
- Confirm D1–D7 with the owner. If the spike fails, choose the Kit 2 fallback.
- Exit: decisions recorded here; a throwaway branch proves build + deploy + CMS.

## Phase 1 — foundation (2–3 days) — implemented

- Create the new scaffold on a branch; add tokens/reset skeleton, `src/lib` map.
- Move output to `build/`; add `.github/workflows/deploy.yml` (build + artifact).
- Switch Pages source to GitHub Actions; verify the live URL before deleting `docs/`.
- Add Prettier, `svelte-check`, content validation hook and 404 page.
- Keep the current sections as placeholders; no visual redesign yet.
- Exit: push to `main` deploys; `check`/`lint`/`build` pass; `docs/` removable.

## Phase 2 — content and CMS (3–5 days) — implemented

- Define schemas and enums; migrate CSV to `src/content/**/*.json`.
- Add build-time loader, pure query helpers and validation; remove runtime fetch.
- Add `static/admin/` with Sveltia, GitHub PAT auth, media and i18n.
- Normalize media paths, alt text, dates, topics and missing English titles.
- Exit: adding an academic/code/comics entry via `/admin` updates the page on deploy;
  invalid content fails the build with a useful error; no CSV fetch remains.

## Phase 3 — design system, shell, i18n (4–6 days) — implemented

- Implement tokens, base styles and the component inventory from `design-system.md`.
- Build `PageShell`, header, nav, language switch, ribbon, footer, entry lists and
  filters. Replace per-module duplicates.
- Restructure routes with the optional `[[lang]]` segment; set `lang`, canonical,
  `hreflang`; localize dictionaries and copy.
- Keep the current visual language; this phase is architecture, not a redesign.
- Exit: all five routes render from one shell and registry; both locales work;
  keyboard nav and filters work; no inline styles; visual parity reviewed.

## Phase 4 — visual engines (3–5 days) — implemented

- Implement `patterns.ts`, `GridBackground` and seeded geometry; fix ring-based CV convergence.
- Implement `Portrait2D` as an inline component; route/focus/hover preview; remove
  `d3.xml`, Spanish IDs and mount measurements.
- Apply responsive rules; remove all `max-device-width`; test 390 px.
- Add motion tokens and reduced-motion paths; fix focus, labels and skip link.
- Exit: five distinct backgrounds, stable across resizes; portrait persists and is
  operable by keyboard/touch; no horizontal overflow; a11y pass.

## Phase 5 — CV, PDF, SEO, cleanup (3–4 days) — implemented except cleanup

- Migrate CV to `cv.json`; build short/long `/cv` and print routes; generate four PDFs in CI.
- Add titles, descriptions, OG, sitemap, robots; self-host fonts; optimize media.
- Delete old components, `stores/`, CSVs, hand-made PDFs and generated `docs/`.
- Update AGENTS/docs to match the shipped code.
- Exit: CV data change produces a new PDF on deploy; Lighthouse/SEO basics pass;
  initial JS within budget; repo contains no build artifacts.

## Phase 6 — 3D groundwork (future) — contract only

- Add the skin registry and lazy `SkinHost`; keep `minimal` as default.
- Spike Threlte, a low-res PS1 render target and token overrides for `lowpoly`.
- Prototype model rain with 20 instanced placeholder models; add reduced-motion,
  no-WebGL and mobile fallbacks; dispose resources.
- Define the 3D portrait contract and the GLB/texture naming. Models come later.
- Exit: skin can be toggled without affecting content; 3D chunk is lazy and within
  budget; fallbacks verified; no 3D dependency in `lib/ui` or `lib/content`.

## Acceptance gates

- Build, type check, lint and unit tests pass in CI.
- Five routes at 390 / 768 / 1440: no regression against Phase 0 captures.
- Both locales: correct `lang`, links preserve locale, no missing strings.
- Keyboard-only and reduced-motion passes; no hover-only state.
- No inline appearance styles, no untokenized colors or arbitrary breakpoints.
- Content validated at build; no runtime content requests.
- Initial JS ≤80 KB gzip; 3D lazy; images sized; fonts self-hosted.
- Docs within budget and consistent with the code.

## Out of scope for v1

- Detail pages for every entry, site search, tags pages.
- Dark mode, a third language, comments, newsletter.
- Model production and finished 3D portrait; only the seams and a prototype.
- CMS roles, editorial workflow and non-GitHub editors.

## Risks

- Kit 3 churn: keep the fallback and a one-day spike before committing.
- Pages source change is manual: verify the Actions deploy before deleting `docs/`.
- Schema drift: CI validation and one JSON shape only.
- Scope creep: 3D and extra collections stay behind Phase 6 and feature flags.

## Remaining before launch

1. Switch Pages source to GitHub Actions and verify the first deploy.
2. Remove `docs/` only after that deploy is healthy.
3. Add lowpoly models and the lazy skin when assets exist.

## Open questions

1. Refine the HTML-first CV layout, or bring it closer to the old PDF design?
2. Which 3D feature comes first: model rain or the 3D portrait?
