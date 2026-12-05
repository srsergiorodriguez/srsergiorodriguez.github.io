# Audit — pre-overhaul snapshot

Status: historical. 2026-12-02. Current implementation is in `architecture.md`.
Budget: 120 lines, 100 chars/line.
Method: read every file in `src/`, built the site, rendered 1440 px and 390 px views,
checked the live site, and inspected the git/Pages state.

## Snapshot

- Stack: Svelte 3.55, SvelteKit 1.15, Vite 4.4, adapter-static writing `docs/`.
- Source: 27 files, ~1,400 lines; 5 routes; 5 page modules; 17 components.
- Content: 20 academic entries, 16 code/art entries, 6 comics; 4.9 MB of GIFs.
- Build: succeeds in ~3 s; main client chunk is 80 KB (27 KB gzip), mostly d3.
- Deploy: generated `docs/` is committed (61 files, 7.9 MB); no CI.
- Live site matches `docs/`; `robots.txt` and `sitemap.xml` both return 404.

## Keep

- The monochrome, airy, editorial look; Libre Franklin + Raleway pairing.
- The 10×7 grid as a section metaphor. Changing it per section is the core idea.
- The portrait + accessory idea (glasses, beret, gear, spiral).
- Spanish/English parity, the filterable academic list, and the gallery sections.
- Static hosting: no backend and almost no operational cost.

## P0 — settle before or during migration

- **A1 Docs/deploy collision.** `docs/` is both the deployed build and the obvious
  docs folder. A doc placed there is published or wiped by the next build.
- **A2 Stale deploy path.** The adapter writes `docs/`, but `package.json` runs
  `gh-pages -d build`; `origin/gh-pages` also exists. Two manual paths, one wrong.
- **A3 EOL toolchain.** Svelte 3 / Kit 1 / Vite 4. `eslint-plugin-svelte3` is
  deprecated, there is no ESLint config, and `npm run lint` fails on 143 files.
- **A4 Runtime content.** `MainPageSlot` fetches CSV on mount, so prerendered HTML
  has no content, failures show a spinner, and image paths are page-relative.
- **A5 i18n is local state only.** It resets on reload, reads `?lang` once, never
  updates `<html lang>`, and never changes the URL. English has `type: "tipo"`,
  duplicate `portfolio` keys, and mixed language field names in the data.

## P1 — user-visible defects and maintenance traps

- **A6 Three backgrounds.** `Background.svelte`, `Bg.svelte`, `Background c.svelte`
  duplicate the same logic; only the first is imported. Geometry uses `Math.random()`
  on every render, styles are set through 19 d3 `.style()` calls, and the layer sits
  at `z-index: -1`. CV lines mirror (`x2 = w - x1`) instead of converging.
- **A7 Portrait is coupled and partial.** It is the home page module, so section
  pages have no portrait. The accessory changes on nav `mouseover` only; keyboard and
  touch never trigger it. It fetches the SVG at runtime with `d3.xml`, depends on
  Spanish IDs, measures on mount, and only listens to `window.resize`.
- **A8 Responsive rules are ad hoc.** Six queries use deprecated `max-device-width`
  while one uses `max-width`; breakpoints are 400/450/550/1000 px. A 390 px viewport
  render shows nav overflow and a clipped portrait; `max-device-width` also ignores
  narrow desktop windows, so the mobile layout only appears on devices that report it.
- **A9 Accessibility gaps.** `<button>` is nested inside `<a>` in `HoriBar` and
  `CVModule`; there is no `:focus-visible` styling, no skip link, no `<label>` for
  the language select, and `user-select: none` is applied broadly.
- **A10 Tokens are not a system.** Eight root variables; the three accent tokens are
  all black. There are no spacing, type, radius, motion or z-index scales, while
  `white`, `black`, `#3290f5` and `rgb(128,128,128)` are hardcoded.
- **A11 Components are duplicated.** `DefaultList`, `FilterList` and `FilterGallery`
  overlap heavily; `CodeModule` and `ComicsModule` are near copies. `Filter` mutates
  its `filtered` prop and queries the DOM to reset selects.
- **A12 Data model is informal.** Academic uses `name_en`/`name_es` and `en`/`es`;
  code and comics use `info_Español`/`info_English`. Four of 20 academic rows lack
  `name_en`; `¡Zine!` appears in both code and comics; date filter options sort lexically.
- **A13 Small bugs and dead code.** `CVModule` overwrites its `data` prop;
  `Waitanimation` never clears its interval; `CodeModule` derives keys before the
  null check; `selectedModule`, `Bg`, `Background c`, `DefaultList`, `FilterGallery`
  and `Dropdown` are unused. `capitalize` is exported as a readable store.
- **A14 SEO and metadata are missing.** No page titles, descriptions, canonical
  URLs, Open Graph, sitemap or robots file. `app.html` hardcodes `lang="en"` while
  Spanish is the default.
- **A15 Performance is unmanaged.** 4.9 MB of GIFs and 1.2 MB images load eagerly;
  the full d3 bundle ships for simple lines; Google Fonts are imported with
  render-blocking `@import`; images have no dimensions.
- **A16 No safety net.** No CI, tests, type checking, custom 404 or error handling.
  A failed CSV or SVG fetch leaves the page blank with no message.

## P2 — polish and opportunities

- **A17 Analytics.** Umami is loaded from a third-party host without a documented
  privacy note or consent decision.
- **A18 Docs.** Before this audit the README was two lines and decisions lived only in
  the author's head. This folder is the start of the fix.
- **A19 Asset hygiene.** `static/code` is 6.6 MB; some GIFs are screen recordings
  that could be MP4/WebM. The built `docs/` tree duplicates all of `static/`.

## Risks of a naive migration

- Rewriting visuals and data at the same time makes regressions hard to isolate.
- Moving to Svelte 5 without changing the data flow leaves the runtime fetch and
  the spinner in place.
- Adding a CMS before defining schemas turns CSV quirks into permanent JSON.
- Adding 3D before the visual shell has contracts will leak Three.js into content
  components.
