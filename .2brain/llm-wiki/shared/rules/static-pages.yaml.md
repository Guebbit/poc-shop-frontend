---
source: shared/rules/static-pages.yaml
generated_at: 2026-12-14T09:49:05.585460+00:00
model: claude-code:claude-sonnet-5-5
---

# shared/rules/static-pages.yaml

## Purpose
Declares the shell's prose pages (static content such as terms and privacy) and the order in which they are linked everywhere, such as the footer and cross-links. It is the single list the router and link-rendering code use to know which static pages exist.

## Key elements
- `pages`: ordered list of page names. Current entries are `terms`, `privacy` and `legal`.
- Each name is used in three ways: as the route name (`terms` becomes `StaticTerms`), as the translation namespace, and as the position in link listings.

## Relationships
- `src/modules/shop/static-pages.yaml`: a module can bring its own pages in `src/modules/<module>/static-pages.yaml`, using the same format. Module pages follow the shell pages in this file, ordered by module folder name. The shop module is one such module.

## Notes
- Adding a page here requires a view's text in both locale files, because the name doubles as the translation namespace.
- The router builds one route per entry, so adding an entry adds a route.
- Reordering entries changes the link order everywhere the pages are listed.
