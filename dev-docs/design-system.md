# Design system

Status: implemented baseline; `src/lib/design/tokens.css` is the source of truth.
Budget: 120 lines, 100 chars/line. `src/lib/design/tokens.css` is the source.

## Principles

Personal, clean, playful. The grid and portrait carry personality; chrome stays quiet.
Monochrome first; one system, two skins; tokens or nothing; motion is optional.

## Tokens

```css
:root {
  --color-bg: #f0f5f4; --color-ink: #101010; --color-ink-muted: #4c5352;
  --color-line: #111; --color-surface: #fff; --color-focus: #1c6ed5;
  --font-body: "Libre Franklin", system-ui, sans-serif;
  --font-display: "Raleway", system-ui, sans-serif;
  --text-sm: .875rem; --text-base: 1rem; --text-lg: 1.125rem; --text-xl: 1.375rem;
  --text-2xl: 1.75rem; --text-section: 1.5rem;
  --text-display: clamp(2.6rem, 6.4vw, 4rem);
  --leading-tight: 1.04; --leading-body: 1.62;
  --space-1: .25rem; --space-2: .5rem; --space-3: .75rem; --space-4: 1rem;
  --space-5: 1.5rem; --space-6: 2rem; --space-7: 3rem; --space-8: 4rem;
  --container: 70rem; --measure: 66ch; --border: 1px; --radius-sm: 2px;
  --dur-fast: 140ms; --dur-base: 240ms; --dur-slow: 480ms;
  --ease-out: cubic-bezier(.2,.8,.2,1);
  --ease-back: cubic-bezier(.34,1.56,.64,1);
  --z-bg: 0; --z-content: 1; --z-nav: 10; --z-overlay: 100;
}
```

## Type

| Role | Token | Notes |
| --- | --- | --- |
| Display / h1 | `--text-display` | display font, 600, tight leading |
| Section / entry | `--text-2xl` / `--text-xl` | display font, 700 |
| Body | `--text-base` | body font, 300–400, `--measure` |
| Meta / label | `--text-sm` | muted; labels 500–700, sentence case |

Self-host both families as WOFF2 with `font-display: swap`; remove the Google Fonts
`@import`. Do not add a third family.

## Breakpoints

Mobile-first; use `min-width` only. Replace every `max-device-width` query.

| Name | Width | Typical change |
| --- | --- | --- |
| `sm` | 30rem / 480px | single-column lists, smaller display type |
| `md` | 48rem / 768px | two-column entry rows |
| `lg` | 64rem / 1024px | full nav, wider portrait |
| `xl` | 80rem / 1280px | max container breathing room |

## Components

| Component | Role | Variants / props |
| --- | --- | --- |
| `Button` | Action or download | `primary`, `ghost`, `icon`; `href` renders `<a>` |
| `SelectField` | Native select with label | `label`, `options`, `value` |
| `FilterBar` | Collection filters | `filters`, `value`, `onchange`, `onreset` |
| `EntryList` | Section entries | `list`, `gallery`; `items`, `href`, `media` |
| `MediaFrame` | Image/GIF/video slot | `src`, `alt`, `aspect`, `loading` |
| `PageShell` | Page chrome | `section`, `children` snippet |
| `SiteHeader` / `SiteNav` | Name, switch, section links | `locale`, `sections`, `active` |
| `PortraitHost` | Facet visual | `facet`, `preview` |
| `GridBackground` | Section pattern | `pattern`, `seed` |
| `SkinHost` | Lazy visual skin | `skin` |

## Styling rules

1. No `style=` attributes and no imperative `.style()` for appearance.
2. No raw colors, font sizes, spacing, shadows or durations in component CSS.
3. Styles are scoped; globals are reset, tokens and base elements only. Variants are
   props mapped to classes; callers cannot pass arbitrary CSS.
4. Do not style by ID or use `!important`.
5. Use logical properties (`margin-inline`, `padding-block`) where direction matters.
6. Icons are inline SVG components, never PNGs.
7. Focus and hover share one affordance; focus is never removed.
8. `user-select: none` only on controls, never on content.

## Svelte 5 conventions

- Props: `let { title, items = [] } = $props();` with types.
- Local state: `$state`; derived: `$derived`; `$effect` only for external sync.
- Slots become snippets: `{@render children()}`.
- Callbacks replace `createEventDispatcher`.
- Cross-cutting state (locale, skin, preview) lives in `.svelte.ts` or context; never
  mutate props or bind to a parent's object without an explicit callback.

## Accessibility

- Landmarks `header`/`nav`/`main`/`footer`, one `h1` per page; `aria-current="page"`
  on the active nav link; real links for navigation.
- Every control has a visible or visually hidden label; the language switch is a select.
- Skip link to `#main`; visible `:focus-visible` ring using `--color-focus`.
- Touch targets at least 44×44 px; nav is not hover-only.
- Images have meaningful alt; decorative SVG/grid/canvas is `aria-hidden`.
- Contrast at least 4.5:1; never encode state by color alone.

## Motion

- `--dur-fast` hover, `--dur-base` facet changes, `--dur-slow` background morphs.
- `--ease-out` by default, `--ease-back` only for accessory reveals; no infinite
  motion in the default skin and no scroll parallax.
- Reduced motion: instant changes; opacity crossfades at most 100 ms.

## Skins

- `data-skin="minimal"` is default; `data-skin="lowpoly"` overrides the same tokens.
- Content/UI never branches on skin; lowpoly may add palette, dithering, pixelation
  and 3D tokens, not layout contracts.
- A skin ships a no-WebGL and reduced-motion fallback.

## Review checklist

- New value? Token. New pattern? Component. New section? Registry entry.
- No inline style, hardcoded color or arbitrary breakpoint; keyboard, 390 px, both
  locales and reduced motion pass.
