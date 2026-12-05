# Architecture

Status: implemented baseline (Phases 1–5); lazy 3D remains a target.
Budget: 120 lines, 100 chars/line.

## Flow

`content JSON -> build -> prerender -> PageShell -> visuals -> routes`

## Module map

```text
src/lib/design/   tokens.css, reset.css, base.css, print.css
src/lib/ui/       Button, FilterBar, AcademicList, EntryGallery, CollectionPage, MediaFrame, CVView
src/lib/layout/   PageShell, SiteHeader, SiteNav, LanguageSwitch, Ribbon, Footer
src/lib/i18n/     locales.ts, dictionaries/{es,en}.ts, t(), formatDate()
src/lib/content/  schema.ts, loaders.ts, query.ts
src/lib/visual/   GridBackground, patterns.ts, Portrait2D, facet.svelte.ts
src/lib/skins/    registry.ts, ambient.ts
src/routes/       [[lang]]/+layout.svelte, [[lang]]/..., [[lang]]/cv/print/[form]
static/admin/     Sveltia index.html + config.yml
```

## Sections

Registry at `src/lib/site/sections.ts`; it drives nav, routes, background and portrait.

```ts
type Section = { id: SectionId; path: string;
  background: PatternId; accessory: AccessoryId };
```

## Routing and shell

- Spanish is unprefixed; English is `/en/...`; validate an optional `[[lang]]` segment.
- `PageShell` renders header, nav, ribbon, content and footer on every route.
- Active section comes from the route, not a hover store.
- The portrait is a shell-level slot. On the home nav, hover/focus previews a facet;
  on section pages the route is the base; hover/focus still previews. Not a page module.
- `/cv` renders short/long CV data; `/cv/print/{short,long}` is print-only; 404s otherwise.

## i18n

- Locale is route state. `es` is default, `en` explicit, invalid values fall back.
- Dictionaries are typed TS modules (no HTML); content is localized at rest.
- The layout sets `<html lang>`, canonical and `hreflang`; the switch preserves path.
- No runtime fetch or translation of collection data.

## Content

- JSON under `src/content/` is the source of truth, edited by Sveltia.
- Loaders run at build time with `import.meta.glob`; schemas validate every entry
  and fail the build on error.
- Filtering and sorting are pure functions in `query.ts`, tested without a DOM.
- Entries carry `slug`, `order`, `featured`, years and media; components never fetch.

## Background engine

| id | section | geometry | stroke |
| --- | --- | --- | --- |
| `calm` | home | offset 10×7 grid | dotted |
| `grid` | academic | straight 10×7 field | dashed 2/6 |
| `jagged` | code | seeded per-endpoint offsets | dashed 4/5 |
| `offset` | comics | seeded parallel displacement | solid |
| `wave` | music | sine-offset verticals and horizontals | dashed |
| `converge` | cv | edge-to-edge tangents around a central circle | dashed |

- `patterns.ts` returns endpoints from `(width, height, seed)`. Pure and testable.
  Use a seeded PRNG, not `Math.random()`, so a section is stable across renders.
- Draw an SVG sized by `ResizeObserver`; geometry via attributes, appearance via
  classes. `vector-effect="non-scaling-stroke"` keeps strokes stable.
- Transition by interpolating endpoints; reduced motion switches instantly. CV lines
  are tangents around a central circle, leaving the middle open for the content.
- Background is fixed at `z-index: var(--z-bg)`, `aria-hidden`, `pointer-events:none`.
  Never use negative z-index.

## Portrait engine

- `Portrait2D` props: `{ facet, variant }`; `PageShell`/`SiteHeader` compute
  `preview ?? section.accessory`. It is inline SVG, not a runtime `d3.xml` fetch.
- Asset IDs are English, with no inline `style`, `stroke:currentColor`, semantic classes.
- Accessories share one transition: opacity, 200–300 ms.
- Scale with `viewBox` + `preserveAspectRatio`; no `getBBox()`. This 2D portrait is the
  3D skin fallback.

## Skins and 3D

```ts
type Skin = {
  id: 'minimal' | 'lowpoly';
  loadBackground: () => Promise<Component>;
  loadPortrait: () => Promise<Component>;
  loadAmbient?: () => Promise<Component>;
  tokens?: string;
};
```

- `minimal` is the default; `lowpoly` is registered but unavailable until models exist.
  `<html data-skin>` will swap tokens; the registry is the seam, not a shipped skin.
- When 3D lands, visual modules are lazily imported; Three.js/Threlte stays out of the
  initial chunk and never renders on the server.
- Ambient effects use one bus: `play('model-rain')`, `clear()`. One effect at a time,
  paused when hidden, disposed on unmount.
- Model rain: 20 instanced models, spawn above the viewport, gravity + rotation,
  despawn below; reduced motion skips it; no layout shift or scroll hijack.
- 3D portrait: same `{ facet }` contract; textures per facet; fall back to 2D on load
  failure or no WebGL. Budget: 3D chunk ≤250 KB gzip, DPR ≤1.5, 60 fps.

## Rendering and budgets

- `prerender = true` and `ssr = true`; content is in the HTML, only visuals hydrate.
- Per-page title/description/canonical/OG; sitemap/robots. Initial JS ≤80 KB gzip;
  fonts self-hosted; images sized/lazy; LCP <2.5 s, CLS <0.1, no overflow at 390 px.

## Contracts

- One registry; no duplicated nav/facet maps; no component fetches or reads DOM state.
- Visual engines accept data and never import content modules.
- 3D is a skin implementation, never a dependency of `ui/` or `content/`; every visual
  behavior has a reduced-motion and no-WebGL path.
