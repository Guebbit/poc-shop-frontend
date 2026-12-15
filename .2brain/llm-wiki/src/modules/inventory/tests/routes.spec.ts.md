---
source: src/modules/inventory/tests/routes.spec.ts
source_sha256: ffcbfb1d914317857134f899bf41178f4b33f9c40a2cd524710c1bc324555985
context_sha256: 2afd1f2efa553521b4ff0dc12693384317c1542f2b19af1a17cb5840b4145144
generated_at: 2026-12-14T11:20:33.793472+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the `meta.access` and `meta.can` values declared by each inventory route. It checks the module's own route records directly, so it needs neither the locale prefix nor the rest of the app. Each expected value is written out by hand instead of derived. That way a route that quietly loses `meta.access` can't pass as a public one. The router spec proves enforcement is attached. This spec proves the declarations exist.

## Key elements
- `byName(name)`: helper that finds a record in the imported `routes` array by its `name`. It returns `undefined` if no route has that name.
- `it.each` table: expects `InventoryLedger` to have `access` `auth` and `can` `['read', 'StockLevel']`. Expects `PreordersBoard` to have `access` `auth` and `can` `['display', 'Order']`. It also asserts each route exists.
- Preorder board test: asserts `PreordersBoard` has `can` equal to `['display', 'Order']`. The comment explains that `read:Order` would admit a customer, but the board lists other people's orders.
- Completeness test: asserts the sorted route names equal exactly `['InventoryLedger', 'PreordersBoard']`. A new route added without an access decision makes it fail.

## Relationships
- Imports the default `routes` export from `src/modules/inventory/routes.ts` (`../routes`). That array is the only thing under test.
- Uses the `RouteRecordRaw` type from `vue-router`, for typing only.

## Notes
- The completeness test is the only guard on routes not listed in the table. Its comment says the stock board and its write forms are otherwise unguarded by any spec. Adding a route therefore means updating this file.
- The `it.each` rows use `action ? [action, subject] : undefined` for the `can` check. Both current rows have an action, so the `undefined` branch isn't exercised.
- The spec lives with the module as a fact about this domain (see `docs/understand/modules.md`).
