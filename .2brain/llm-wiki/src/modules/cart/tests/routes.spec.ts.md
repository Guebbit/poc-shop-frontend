---
source: src/modules/cart/tests/routes.spec.ts
source_sha256: 2fe6fe3b9b2ff80b2494c8294a4f706dfa02d877faa6571755b921a9b3b61e66
context_sha256: 8011b04b8268bc750ad6486334f269ef8bddcfd1f037effd0e3cdbea0164bfb2
generated_at: 2026-12-14T11:04:44.475912+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the access requirement (`meta.access`) declared by every route in the cart module. It guards against a route silently losing its `meta.access`, which would leave it open to anyone while all other tests keep passing. Expected values are written out literally rather than derived from the records under test. The spec lives with the module because these are facts about the cart domain, and it complements a separate router spec that checks enforcement is attached.

## Key elements
- `byName(name)`: helper that finds a `RouteRecordRaw` in the imported `routes` by its `name`.
- `describe('cart route access')`: the test suite, containing three checks:
  - `it.each([['Cart', 'open']])`: asserts the `Cart` route exists and has `meta.access === 'open'`. The table is where new routes and their expected access values get added.
  - `asks no permission`: asserts `Cart` has no `meta.can`.
  - `declares no route this file does not know about`: compares the sorted list of route names to `['Cart']`, so adding a route without deciding its access fails the test.

## Relationships
- Imports the default export (route records array) from `src/modules/cart/routes.ts` and asserts directly against those records. It does not use a resolved router, so it needs neither the locale prefix nor the rest of the app.

## Notes
- `Cart` is `open` rather than `auth` because guests also have a cart, kept in the browser until sign-in merges it.
- The module docs say this spec proves the declarations exist, while the router spec proves enforcement is attached.
- Adding a route to `routes.ts` requires updating both the `it.each` table and the name list in the last test.
