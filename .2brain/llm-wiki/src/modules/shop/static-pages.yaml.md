---
source: src/modules/shop/static-pages.yaml
source_sha256: 829594bea399c678c118f230ccc007c56c859ac697a1f44127b86437c20d0d6e
context_sha256: 0d27e491a5a41a8f8cb5d4abeb92c8b269008a324130bceebf6f1c991263bb23
generated_at: 2026-12-14T12:44:27.919537+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/static-pages.yaml

## Purpose
Declares the prose (static) pages that the shop module adds to the site's base set of static pages. They are appended after the base pages in link order.

## Key elements
- `pages`: ordered list of page names. It currently holds `about` and `faq`.

## Relationships
- `shared/rules/static-pages.yaml` holds the site's own static pages. This file extends that list, and the shop's pages come after the shared ones in link order.

## Notes
- A page name is also its route name and its translation namespace. Adding an entry requires three other pieces:
  - a view in `views/`
  - a route in `routes.ts`
  - the page's text in `locales/`
- The order of entries sets the link order among the shop's pages.
