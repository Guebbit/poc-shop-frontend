---
source: src/ui/organisms/CardMaterialStat.vue
source_sha256: 174c81eb29986ef09b136b1b37b274e68eee52fbef88c16a61b11ae51c9942b1
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:30:35.598020+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/CardMaterialStat.vue

## Purpose
A small stat tile built on Vuetify's `v-card`. It shows a title label, a large headline value and an optional subtitle. The card's top border is colored by a theme accent. The only logic is building the Vuetify `border` prop string. The rest is layout.

## Key elements
- **Props** (`defineProps`):
  - `title: string`: the stat label. It is rendered uppercase in small, tracked text.
  - `value: string | number`: the headline value. The caller must format it already. It uses `wrap-anywhere` so long values wrap.
  - `subtitle?: string`: an optional secondary line under the value. It renders only when set (`v-if`).
  - `accent?: ThemeAccent`: the theme accent for the top border. It defaults to `primary`.
- **`border` (computed)**: returns `` `t-lg ${accent ?? 'primary'} opacity-100` ``. This gives a 4px top edge (`t-lg`) in the accent color at full opacity. It is passed to `v-card`'s `border` prop.
- **Template**: a `v-card` with a `min-w-44` class containing a `v-card-text` with three `<p>` elements (title, value, optional subtitle).

## Relationships
The graph shows no neighbors, so the file has no tracked interactions with other files in the dependency graph. It renders the Vuetify components `v-card` and `v-card-text`.

## Notes
- The card has no other border. The all-sides color class that Vuetify adds therefore shows only on the top edge.
- Styling uses utility classes (Tailwind-style names such as `text-xs`, `tracking-widest` and `mt-2`) alongside Vuetify.
- Nothing in the file formats `value`. Pass a display-ready string or number.
