---
source: src/ui/organisms/ItemDetailLayout.vue
source_sha256: 0e4c0f91091309d92448bbde6dd23bf3aa1061d9684982b11f8e4b6e40bb1cfd
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:58:16.338665+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/ItemDetailLayout.vue

## Purpose
Shared page skeleton for entity detail/edit pages (product, order, user, etc.). It arranges a hero, optional stat tiles, a main card, an optional aside and optional page-level actions. It also sets the `--detail-accent` CSS variable, so `ItemDetailField`, `ItemDetailHero` and chips nested inside pick up the entity's accent color.

## Key elements
- **`accent` prop** (optional `ThemeAccent`, imported from `src/ui/types.ts`): the theme accent. The root `<section>` sets `--detail-accent` to `var(--v-theme-<accent>)`, with `primary` as the default.
- **`useSlots()` (`slots`)**: used to check which optional slots the caller provided. The stats, aside and actions regions are rendered only when their slot is present.
- **Slots**:
  - `hero`: rendered first, always.
  - `stats`: placed in a `grid grid-cols-tiles gap-4` container under the hero, rendered only if provided.
  - default: the main card, wrapped in a `min-w-0` div.
  - `aside`: a flex column beside the main card, rendered only if provided.
  - `actions`: a wrapping flex row at the bottom, rendered only if provided.

## Relationships
The dependency graph lists no neighbors. The file imports only the `ThemeAccent` type and Vue's `useSlots`. Its comments name `ItemDetailField`, `ItemDetailHero` and chips as consumers of `--detail-accent`. These are inferred from the comment text, not from any import.

## Notes
- The root is a `flex flex-col gap-6` section. The main grid adds the `lg:grid-cols-detail` class only when the `aside` slot exists. Without an aside, the main card takes the full width.
- Stats sit in their own row under the hero. A source comment says that placing them beside the hero stretched it.
- The `min-w-0` wrappers let the main and aside content shrink inside the grid instead of overflowing.
- `grid-cols-tiles` and `lg:grid-cols-detail` are not standard Tailwind classes. They are presumably custom utilities defined elsewhere in the project, and this file doesn't define them.
