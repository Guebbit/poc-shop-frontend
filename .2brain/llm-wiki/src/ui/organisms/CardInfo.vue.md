---
source: src/ui/organisms/CardInfo.vue
source_sha256: 37eccb2dfc64eab35039595e1b7c156da1e0f0612a0acf0f7feff0c3b67768c4
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:57:26.288681+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/CardInfo.vue

## Purpose
An icon-tile info card. It shows a square gradient tile, colored by a theme accent, next to a title and a description. It is a small presentational component. The only logic is choosing the tile's color classes.

## Key elements
- **Props**
  - `title: string`: card heading, rendered in an `<h3>` with `wrap-anywhere`.
  - `description: string`: body text, rendered in a `<p>` at 80% opacity.
  - `accent?: ThemeAccent`: theme color for the tile. Defaults to `primary`.
- **`ACCENT_CLASSES`**: a constant map from `primary`, `secondary` and `tertiary` to Tailwind gradient classes. Each is `bg-linear-to-br from-<accent> to-<accent>-darken-1 text-on-<accent>`. The `darken-1` variation comes from the Vuetify theme `variations` config.
- **`accentClass`**: a computed value that looks up `ACCENT_CLASSES[props.accent ?? 'primary']`.
- **Template**
  - A `v-card` with a grid layout (`grid-cols-term`, `gap-4`, `p-5`).
  - The left cell is an `aria-hidden` rounded tile with `accentClass` applied.
  - The right cell holds the title and description.
- **`icon` slot**: replaces the tile's content. If it isn't provided, a lucide `Info` icon (size 28) is shown.

## Relationships
No dependency-graph neighbors. The file only uses external or framework pieces: `computed` from `vue`, `Info` from `lucide-vue-next`, the `ThemeAccent` type, and the Vuetify `v-card` component.

## Notes
- `ACCENT_CLASSES` is kept as a top-level `*_CLASSES` const so the Tailwind lint can read the class strings.
- The prop is named `accent` to match other theme-color props in this kit (`CardMaterialStat`, `ItemDetailLayout`).
- The icon tile is `aria-hidden`, so any icon passed through the slot is hidden from assistive tech.
