---
source: src/modules/shop/tests/routes.spec.ts
generated_at: 2026-12-19T11:43:52.529482+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/routes.spec.ts

## Purpose
Vitest spec that pins the shop module's two static prose pages (About and FAQ). It checks the module's raw route records directly, not a resolved router. Each page must be public, carry a title for the announcer, and use the route name that `staticPageRouteName` computes, since all links to these pages are by name.

## Key elements
- **`shop route records` / parameterized test** — `it.each` over `['about', 'StaticAbout']` and `['faq', 'StaticFaq']`. For each, it finds the record by `path` and asserts:
  - `name` equals the expected literal name.
  - `name` equals `staticPageRouteName(path)`.
  - `meta.title` equals `static-pages.<path>.title`.
  - `meta` has no `access` property, which makes the page public.
- **Exhaustiveness test** — asserts that the route names in the table are exactly `['StaticAbout', 'StaticFaq']`, in that order. Adding or removing a route fails the test.

## Relationships
- **`../routes` (`src/modules/shop/routes.ts`)** — the default-exported route record array under test. It is read as plain records, with no router instance.

## Notes
- The `access` check uses `not.toHaveProperty` because the route table `satisfies` `RouteRecordRaw[]`. A key the table doesn't declare isn't readable, so the test treats absence as the assertion.
- The final test fails when a new shop route is added, so the expected list here must be updated with it.
- Expected names are cross-checked against `staticPageRouteName` from `@/infrastructure/static-pages.ts`.
