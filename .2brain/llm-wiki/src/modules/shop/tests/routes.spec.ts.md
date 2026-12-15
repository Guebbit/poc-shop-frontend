---
source: src/modules/shop/tests/routes.spec.ts
generated_at: 2026-12-14T12:45:05.977390+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the shop module's two static prose pages (About and FAQ) against the module's own route records in `../routes`, not a resolved router. It checks that each page is public, has a title the announcer can read, and uses the route name that `staticPageRouteName` computes. That last check matters because every link to these pages is by name.

## Key elements
- **`it.each` case, `about` → `StaticAbout` and `faq` → `StaticFaq`**: finds the record whose `path` matches, then asserts:
  - `name` equals the expected literal.
  - `name` equals `staticPageRouteName(path)`.
  - `meta.title` equals `static-pages.<path>.title`.
  - `meta` has no `access` property.
- **`'declares no route this file does not know about'`**: asserts that the names of all route records equal exactly `['StaticAbout', 'StaticFaq']`. Adding a route to the module fails this test until the spec is updated.

## Relationships
- **`src/modules/shop/routes.ts`**: the default-exported route array under test. The spec reads its `path`, `name` and `meta` fields directly.

## Notes
- Public access is asserted by the absence of `meta.access`, using `not.toHaveProperty('access')`. The route table `satisfies` `RouteRecordRaw[]`, so an undeclared key can't be read directly.
- Route paths are matched without a leading slash (`about`, `faq`).
- The expected route names are also compared against `staticPageRouteName`, imported from `@/infrastructure/static-pages.ts`.
