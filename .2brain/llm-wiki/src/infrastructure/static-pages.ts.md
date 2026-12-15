---
source: src/infrastructure/static-pages.ts
source_sha256: 11069362a3414d666decb1f003a8a338ef41432ef48f189972b83fa1dc977a2e
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:01:46.586550+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/static-pages.ts

## Purpose
Single source of truth for the site's prose pages (terms, privacy, legal) and for the rule that converts a page name into its router route name. The router, the footer, and pages that cross-link their siblings all read from here, so the mapping is defined in exactly one place.

## Key elements
- `STATIC_PAGES` — the list of static page names, re-exported from `STATIC_PAGE_NAMES` in `./static-pages.generated`. The order is the order in which pages are linked everywhere (footer, cross-links).
- `StaticPageName` — type: the union of the entries in `STATIC_PAGES` (`(typeof STATIC_PAGES)[number]`).
- `staticPageRouteName(page)` — returns the route name for a page by prefixing `Static` and capitalizing the first letter, e.g. `terms` becomes `StaticTerms`.

## Relationships
- No dependency-graph neighbors are listed for this file.
- The module doc says the router, the footer, and pages that cross-link siblings consume it, but those consumers are not visible from the file itself.

## Notes
- The page list itself is not defined in this file. To add or reorder pages, change whatever produces `static-pages.generated`.
- `staticPageRouteName` only computes the string. The route must be declared with that exact name in the router, which this file does not enforce.
- The return type is plain `string`, not a literal union, so a typo in a route declaration is not caught by the type system.
