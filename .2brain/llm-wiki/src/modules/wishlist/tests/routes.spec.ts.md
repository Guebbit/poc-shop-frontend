---
source: src/modules/wishlist/tests/routes.spec.ts
source_sha256: 6f1419645193af255bf56373d7bf6cea852b75160b0c655ca172cbac75f17a7e
context_sha256: 02bd5b6d50cebd89cd99db7a698de6358d99bf484900d934cc1ff0c27ca1fda4
generated_at: 2026-12-14T13:22:57.489501+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/tests/routes.spec.ts

## Purpose
A Vitest spec that guards the access requirement on the wishlist module's routes. If a route loses its `meta.access` setting, it keeps rendering and is silently open to everyone. These tests fail in that case. The file's own docstring says it follows the same reasoning as the account module's equivalent spec.

## Key elements
- **`describe('wishlist route access')`** is the single test suite.
- **`Wishlist declares access: auth`** finds the route named `Wishlist` in the default-exported routes array. It asserts the route exists and that `meta.access` is `'auth'`.
- **`declares no route this file does not know about`** asserts that the route names are exactly `['Wishlist']`. Adding, removing or renaming a route fails this test until the spec is updated, which forces a decision about access for the new route.

## Relationships
- Imports the default export (the route array) from `src/modules/wishlist/routes.ts` and tests it directly. Nothing is mocked.

## Notes
- Because of the exact-list assertion, any new wishlist route needs an access check added here, along with an update to the expected name list.
- The tests only inspect route metadata. They don't check that the access rule is enforced at navigation time.
