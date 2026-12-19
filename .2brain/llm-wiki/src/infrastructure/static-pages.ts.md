---
source: src/infrastructure/static-pages.ts
source_sha256: 11069362a3414d666decb1f003a8a338ef41432ef48f189972b83fa1dc977a2e
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:04:37.441452+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/static-pages.ts

## Purpose
Single source of truth for the site's prose pages (terms, privacy, legal) and for converting a page name into its router route name. The router, the footer, and pages that cross-link siblings all read from here, so the name-to-route mapping lives in one place.

## Key elements
- `STATIC_PAGES` — the ordered list of static page names, re-exported from `STATIC_PAGE_NAMES` in `./static-pages.generated`. The order is the order in which pages are linked everywhere (footer, cross-links).
- `StaticPageName` — type: any element of `STATIC_PAGES`.
- `staticPageRouteName(page)` — returns the router route name by prefixing `Static` and capitalizing the first letter (`terms` becomes `StaticTerms`).

## Relationships
No graph neighbors. Per its module doc, the router, the footer, and cross-linking pages consume these exports, but none are identified in the dependency graph, so no specific files are named here.

## Notes
- The page list is not defined in this file. Adding or removing a page means changing whatever produces `static-pages.generated`.
- The route name must match what the router declares. The function only builds the string and doesn't check it against the router.
