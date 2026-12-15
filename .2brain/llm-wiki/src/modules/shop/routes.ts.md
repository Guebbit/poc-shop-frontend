---
source: src/modules/shop/routes.ts
source_sha256: a272b98b11c409634037cabc13f0a644cd41ac0bb8cf6e029bf3b3a5d5af6ee0
context_sha256: c714cbdf8eb9f4de0f148f31e45e5bc5639c8c78f498f6fda310d9226e871c63
generated_at: 2026-12-14T12:44:07.992837+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/routes.ts

## Purpose
Defines the route records for the shop module's two public prose pages: About and FAQ. Anyone can read them, signed in or not. The file's own comments say the text comes from the dictionary and the structure (feature grid, FAQ topics) comes from the view. The pages are about the shop itself, not a domain.

## Key elements
- **Default export**: an array of `RouteRecordRaw` entries, checked with `satisfies RouteRecordRaw[]`.
  - `about`: path `'about'`, lazily loaded view `AboutPage.vue`, title key `static-pages.about.title`.
  - `faq`: path `'faq'`, lazily loaded view `FaqPage.vue`, title key `static-pages.faq.title`.
- Both routes get their `name` from `staticPageRouteName('about')` or `staticPageRouteName('faq')`, a helper imported from the infrastructure static-pages module.
- Each route's `meta.title` is a dictionary key, not literal text.
- Each view is loaded lazily with a dynamic `import()` from the module's `views` directory.

## Relationships
- `src/modules/shop/module.ts` is the module entry point. Presumably it registers these routes, but that code isn't visible in this file.
- `src/modules/shop/tests/routes.spec.ts` is the test file for these routes.

## Notes
- Paths are relative (`'about'`, `'faq'`, no leading slash). They are presumably nested under a parent route that the module sets up.
- This file declares no auth guard or other access meta. The "public" behavior comes from that omission and from the module doc comment.
