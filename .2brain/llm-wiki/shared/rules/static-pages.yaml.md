---
source: shared/rules/static-pages.yaml
generated_at: 2026-12-19T10:57:46.891735+00:00
model: claude-code:claude-sonnet-5-5
---

# shared/rules/static-pages.yaml

## Purpose
Declares the shell's prose (static) pages and the order in which they are linked everywhere, such as the footer and cross-links. It is the single list the router and link rendering draw from.

## Key elements
- `pages`: ordered list of page names: `terms`, `privacy`, `legal`.
- Each name does double duty:
  - It is the route name, with `terms` becoming `StaticTerms`.
  - It is the translation namespace for that page's text.

## Relationships
- `src/modules/shop/static-pages.yaml`: a module can bring its own pages in `src/modules/<module>/static-pages.yaml`, using the same format. Module pages come after the pages in this file, ordered by module folder name. The shop module's file is one such extension.

## Notes
- Adding a page here requires the view's text in both locale files.
- The router builds one route per entry, so a new name creates a new route.
- Changing the order changes the link order everywhere.
