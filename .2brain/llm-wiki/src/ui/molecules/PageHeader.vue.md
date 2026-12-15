---
source: src/ui/molecules/PageHeader.vue
source_sha256: c0549d25bedc3bb4e972f96761aab1916da164bf0615230d8d12a6fc00f0ee3d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:29:17.249087+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/PageHeader.vue

## Purpose
A page hero (header) component. Views whose title is not simply `route.meta.title` translated (for example, a dynamic title or richer markup) render this themselves at the top of their own body.

## Key elements
- **`title` prop** (optional `string`): the hero's title text, shown when the default slot is not overridden.
- **Default slot**: replaces the whole hero content. The fallback content is an `<h1>` showing `title`, followed by a decorative accent bar. The bar is a short, rounded gradient from `primary` to `tertiary`, marked `aria-hidden`.
- **Layout**: a `<header>` with vertical padding. Its content sits in a centered container (`max-w-7xl`, `px-4`).

## Relationships
None. The file has no graph neighbors and imports nothing.

## Notes
- The file's doc comment says a route that sets `meta.customHero: true` tells `LayoutDefault` to stay out of the way. A view that renders `PageHeader` itself is therefore meant to set that flag on its route. This is documented only in the comment, not enforced in this file.
- The accent bar's horizontal margin comes from the CSS variable `--page-title-bar-margin`. That variable is defined elsewhere.
- If you override the default slot, you also lose the accent bar and the `h1`. You must supply your own heading.
