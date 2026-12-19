---
source: shared/rules/static-pages.yaml
<<<<<<< HEAD
generated_at: 2026-12-14T09:49:05.585460+00:00
=======
generated_at: 2026-12-19T06:07:33.916045+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# shared/rules/static-pages.yaml

## Purpose
<<<<<<< HEAD
Declares the shell's prose pages (static content such as terms and privacy) and the order in which they are linked everywhere, such as the footer and cross-links. It is the single list the router and link-rendering code use to know which static pages exist.

## Key elements
- `pages`: ordered list of page names. Current entries are `terms`, `privacy` and `legal`.
- Each name is used in three ways: as the route name (`terms` becomes `StaticTerms`), as the translation namespace, and as the position in link listings.

## Relationships
- `src/modules/shop/static-pages.yaml`: a module can bring its own pages in `src/modules/<module>/static-pages.yaml`, using the same format. Module pages follow the shell pages in this file, ordered by module folder name. The shop module is one such module.

## Notes
- Adding a page here requires a view's text in both locale files, because the name doubles as the translation namespace.
- The router builds one route per entry, so adding an entry adds a route.
=======
Declares the ordered list of the shell's static prose pages (`terms`, `privacy`, `legal`). The order defined here is the order in which the pages are linked everywhere, such as the footer and cross-links.

## Key elements
- `pages`: a YAML list of page names, in order:
  - `terms`
  - `privacy`
  - `legal`

## Relationships
This file has no graph neighbors. The comments in the file describe conventions that other parts of the app follow:
- A module can add its own pages in `src/modules/<module>/static-pages.yaml`, using the same format. Those pages come after the pages listed here, ordered by module folder name.
- The router builds one route per entry.
- Each page needs a view's text in both locale files.

## Notes
- Each name does double duty. It is the route name (`terms` becomes `StaticTerms`) and the translation namespace.
- Adding an entry here requires adding the view's text to both locale files.
>>>>>>> core
- Reordering entries changes the link order everywhere the pages are listed.
