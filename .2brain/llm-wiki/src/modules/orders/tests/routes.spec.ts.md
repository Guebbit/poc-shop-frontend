---
source: src/modules/orders/tests/routes.spec.ts
source_sha256: 51d1ea4bdcd3b2f246c2a6594ab6a82e679201ecd674adddb32ae145fb5771af
context_sha256: bfcce0b1b689682aae88b0c1de926c93fc951007438c0e47d1a3445fdc9e649c
generated_at: 2026-12-14T12:01:51.689412+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/routes.spec.ts

## Purpose
A Vitest spec that checks the `meta.access` and `meta.can` declarations on each route record in the orders module against a hard-coded table. A route that quietly loses its `meta.access` looks the same as a public one, and nothing else in the suite would catch that. The spec sits inside the module because the facts belong to this domain. It checks that the declarations exist. The router spec checks that enforcement is attached. It reads the module's raw route records, so it needs no resolved router, locale prefix, or rest of the app.

## Key elements
- `byName(name)` is a helper that finds a `RouteRecordRaw` in the imported `routes` array by its `name`. It returns `undefined` if none matches.
- `orders route access` is the single `describe` block. It holds four tests:
  - A parameterized `it.each` table asserts each route exists, has `meta.access` of `'auth'`, and has the expected `meta.can`:
    - `OrdersList`: no `can`.
    - `SalesOrders`: `['display', 'Order']`.
    - `OrderCreate`: `['create', 'Order']`.
    - `OrderTarget`: no `can`.
    - `OrderEdit`: `['update', 'Order']`.
    - `HeldAccounts`: `['read', 'PurchaseHold']`.
  - A staff-page test checks that `SalesOrders` requires `can: ['display', 'Order']` and that `OrdersList` has no `can`. A comment explains that `read:Order` would admit customers, who hold it for their own orders.
  - A scope test checks the `props` of the two list routes: `OrdersList` has `{ scope: 'mine' }` and `SalesOrders` has `{ scope: 'all' }`.
  - A completeness test compares the sorted route names with the six expected names. It fails if a route is added or removed without updating the table.

## Relationships
- It imports the default `routes` export from `../routes` (`src/modules/orders/routes.ts`). That is the only module under test, and the spec checks its records directly.

## Notes
- Adding or renaming an orders route requires updating both the `it.each` table and the name list in the completeness test. This forces an explicit access decision for each new route.
- The `can` check uses `toEqual(undefined)` for routes with no permission, so those routes must not declare `meta.can`.
- It uses `toSorted()`, which needs a runtime that supports ES2023.
