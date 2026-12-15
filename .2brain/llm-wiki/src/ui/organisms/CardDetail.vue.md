---
source: src/ui/organisms/CardDetail.vue
source_sha256: e8a5b3532b1840e755df1ac700003c83c2ab266e10e78410a3ef56f49e0d42f0
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:30:13.052727+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/CardDetail.vue

## Purpose
The bare card shell that every detail-page card renders through (`ItemDetailHero`, stat tiles, the main content card). It wraps a flat, bordered `v-card` and can optionally render a heading block (title, subtitle, and an actions slot) above the content.

## Key elements
- **`inheritAttrs: false` and `v-bind="$attrs"`**: The caller's classes and attributes land on the `v-card` itself, not on a wrapping element.
- **Props** (all optional):
  - `as`: the card's root tag, one of `'article' | 'aside' | 'div' | 'section'`. It defaults to `article`.
  - `title`: the heading text. The heading block only renders when it is set.
  - `subtitle`: a line under the heading. It only renders when `title` is set.
- **Slots**:
  - `default`: the card content, placed after the heading.
  - `title-actions`: controls at the end of the heading row. It sits inside the `v-if="title"` block, so it only renders when `title` is set.
- **Template**: `<v-card :tag="as ?? 'article'" variant="flat" border class="p-6">`. The heading is an `<h3>` with a `text-lg font-semibold` style. The heading row is a wrapping flex row with `justify-between`.

## Relationships
No dependency-graph neighbors. The module doc names `ItemDetailHero`, stat tiles, and the main content card as consumers, and says detail and edit pages use the `title` heading to open their main card.

## Notes
- The card has fixed `p-6` padding. The `class` passed by a caller is applied through `$attrs` alongside it.
- `title-actions` is never rendered without a `title`, even if the slot is provided.
- The slot name is kebab-case (`#title-actions`). An ESLint naming-convention rule is disabled on that line for this reason.
