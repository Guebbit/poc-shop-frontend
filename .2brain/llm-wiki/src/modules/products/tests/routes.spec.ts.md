---
source: src/modules/products/tests/routes.spec.ts
source_sha256: b15b519d451bd476480709d8a88d8e881c46cc0d60550251f3ef0f2a849ccd6a
context_sha256: d88210f3883a3b6cff58cc0d6acd37bc23bdecb7bfb3e1bff9dd0c55aebbc24b
generated_at: 2026-12-14T12:29:49.058466+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/routes.spec.ts

## Purpose
Vitest spec that checks each products route's declared `meta.access` and permission (`meta.can`). It also checks that the module declares no route beyond the four it knows about. It runs against the module's own route records, not a resolved router. That means it needs no locale prefix and no other part of the app. A route that loses `meta.access` looks the same as a public one, so this spec catches that.

## Key elements
- `byName(name)`: helper that finds a route record in the imported `routes` array by its `name`.
- `describe('products route access')` with two tests:
  - A table-driven `it.each` over four routes. For each one it asserts that the route exists, that `meta.access` matches, and that `meta.can` equals `[action, subject]` (or `undefined` when no action is given).
    - `ProductsList`: no access, no permission.
    - `ProductCreate`: `auth`, `['create', 'Product']`.
    - `ProductTarget`: no access, no permission.
    - `ProductEdit`: `auth`, `['update', 'Product']`.
  - A closed-set check that the sorted route names exactly equal the four names above. Adding a route without updating this file fails the test.

## Relationships
- Imports the default export of `../routes` (`src/modules/products/routes.ts`) and asserts against its raw `RouteRecordRaw` entries.
- It does not touch the router. Its header comment says a separate router spec proves enforcement is attached, while this spec proves the declarations are present.

## Notes
- Expected values are deliberately written out and not derived from the routes, so a silent change fails the test.
- Public routes are expressed as `access` and `can` both `undefined`, not as a "public" value.
- Adding a route means updating both the `it.each` table and the closed-set list.
- The spec lives with the module because the access declarations are a fact about this domain (see `docs/understand/modules.md`).
