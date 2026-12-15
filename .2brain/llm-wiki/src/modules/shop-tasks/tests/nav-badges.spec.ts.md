---
source: src/modules/shop-tasks/tests/nav-badges.spec.ts
source_sha256: 90b34cbb403d082f06f35395f3d0b0f82fe46b58ea5ffae8985af80a2fff1bdb
context_sha256: 7c304dace05aafe92d7c78520e4c97d75da5926f36eb889df6326fd4b2d43a93
generated_at: 2026-12-14T12:42:16.778688+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/tests/nav-badges.spec.ts

## Purpose
Vitest spec checking that each staff nav entry showing an open-work count reads its own key of the shop summary (the data from `GET /shop-tasks/summary`), and no other key. It guards against badges being wired to the wrong summary field.

## Key elements
- `WEARS` — a constant map from nav entry name to the summary key its badge must show:
  - `SalesOrders` → `salesOrders`
  - `PaymentsList` → `salesPayments`
  - `SalesReturns` → `returns`
  - `PreordersBoard` → `salesPreorders`
  - `InventoryLedger` → `inventory`
- Parameterized test (`it.each` over `WEARS`) — for each entry:
  - It sets work counts from `aSummary()`.
  - It finds the entry by name in `collectModuleNavigation(enabledModules)`.
  - It asserts that `entry.badge().value` equals the matching `counts[key]`.
- "wears the next count after the summary is read again" — grabs the `SalesOrders` badge first, then calls `setWorkCounts` with `aSummary({ salesOrders: 9 })`. It asserts that the already-obtained badge's `value` is `9`.
- `afterEach(clearWorkCounts)` — resets the shared work-count state between tests.

## Relationships
- `summary-fixtures.ts` — supplies `aSummary()`, a summary builder that takes optional overrides (such as `{ salesOrders: 9 }`). Both tests use it to produce counts.

## Notes
- Counts are passed to `setWorkCounts` as a spread copy (`{ ...counts }`).
- The second test reads `badge()` before the new counts are set and checks the value afterward. This shows that the badge's `value` reflects the latest counts, not a snapshot taken when `badge()` was called.
