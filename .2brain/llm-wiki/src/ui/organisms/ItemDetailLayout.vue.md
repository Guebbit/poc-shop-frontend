---
source: src/ui/organisms/ItemDetailLayout.vue
source_sha256: 0e4c0f91091309d92448bbde6dd23bf3aa1061d9684982b11f8e4b6e40bb1cfd
context_sha256: 39e647727ec32b2bc91f526ed39ae78c50ee1f8a990ec533b6ff76772b0f4aca
generated_at: 2026-12-14T13:31:52.115921+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/ItemDetailLayout.vue

## Purpose
A shared page skeleton for entity detail/edit pages (product, order, user, etc.). It arranges a hero, an optional row of stat tiles, a main card with an optional aside, and an optional actions row. It also sets the CSS variable `--detail-accent`, so child components such as `ItemDetailField`, `ItemDetailHero` and chips pick up the entity's accent color.

## Key elements
- **`accent` prop** (optional `ThemeAccent`, from `src/ui/types.ts`): the theme accent. It is applied as `--detail-accent: var(--v-theme-<accent>)` on the root `<section>` and defaults to `primary`.
- **`slots` (`useSlots()`)**: used to check which optional slots the caller provided. This lets the layout skip the wrapper elements for `stats`, `aside` and `actions` when they are unused.
- **Slots**:
  - `hero`: rendered first and always present in the template.
  - `stats`: placed in a `grid grid-cols-tiles gap-4` row below the hero. It renders only if the slot is provided.
  - default: the main card, in a `min-w-0` container.
  - `aside`: a flex column next to the main card. It renders only if the slot is provided.
  - `actions`: a wrapping flex row at the bottom. It renders only if the slot is provided.

## Relationships
`src/ui/organisms/DataTable.vue` is the only graph neighbor listed. This file has no import of it and renders no other components, so no direct interaction is visible here. A caller could place a `DataTable` in one of the slots, but this file doesn't do that. Its only imports are the `ThemeAccent` type and `useSlots` from Vue.

## Notes
- The stats row sits under the hero rather than beside it, because placing it beside the hero stretched the hero.
- The two-column layout uses the `lg:grid-cols-detail` class, which is applied only when the `aside` slot is provided. Otherwise the main card takes the full width.
- `grid-cols-tiles` and `grid-cols-detail` are custom Tailwind utilities. This file doesn't define them.
