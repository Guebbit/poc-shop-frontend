---
source: src/app/components/AppNavBarLink.vue
source_sha256: b4a8ec991d288c5dce928b25c4a27cb591b108f4b7765266436ac11c03d493cc
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:49:49.542209+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/AppNavBarLink.vue

## Purpose

One entry in the desktop navigation bar: a text link that shows a lucide icon followed by its full label, with an optional count badge over the icon. Because the visible text is the accessible name, it needs no `aria-label` or tooltip (unlike `AppNavIconButton`).

## Key elements

- **Props** (via `defineProps`):
  - `label: string` – visible, translated text.
  - `icon: Component` – lucide component rendered before the label (size 18, `aria-hidden`).
  - `to: RouteLocationRaw` – locale-prefixed destination.
  - `exact?: boolean` – link is current only on this exact route. Intended for an empty-path child such as Home, which the router would otherwise mark active on every page under its parent.
  - `badge?: number` – count shown on the icon; zero or absent shows no badge.
  - `badgeLabel?: string` – accessible name for the badge (e.g. "3 items"); without it Vuetify announces "Badge".
- **Template**: a `v-badge` (primary color, `top start`, `offset-x` 16) wrapping a text-variant `v-btn` bound to `to`/`exact`. The label sits in a `span` with the `capitalize` class.

## Relationships

No graph neighbors. It is a self-contained presentational component, relying on Vuetify (`v-badge`, `v-btn`) and vue-router types. It mentions `AppNavIconButton` as a sibling whose badge-wrapping pattern it follows.

## Notes

- The badge must wrap the button; nested inside a `v-btn` the count does not show.
- Visibility uses `:model-value="Boolean(badge)"` rather than `v-if`, so the link stays the same element and keeps focus when the count changes.
- `data-test="nav-badge"` is applied only while a badge shows, so tests can assert its absence.
- The `capitalize` class gives the label its own `text-transform`, so lowercase dictionary labels read like the drawer's.
