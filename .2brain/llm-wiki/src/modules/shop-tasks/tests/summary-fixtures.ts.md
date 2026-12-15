---
source: src/modules/shop-tasks/tests/summary-fixtures.ts
source_sha256: 46031eba879c002f228e19d585df1d4d1616296186f8cfa8f1dba17403c91d7e
context_sha256: d8e24db72502a71b2b0daaebb49f69814eefa4144c1935918baf2f0caf718e8d
generated_at: 2026-12-14T12:42:46.783491+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/tests/summary-fixtures.ts

## Purpose
Test fixture factory for the shop work summary, the payload returned by `GET /shop-tasks/summary`. Fixtures are parsed through the generated API schema, so a fixture that drifts from the contract fails here rather than in a screen.

## Key elements
- `aSummary(overrides?: ShopWorkSummary): ShopWorkSummary`: builds a valid summary by running `GetShopWorkSummaryResponse.parse` on default counts merged with the overrides.
  - Defaults: `salesOrders: 4`, `salesPayments: 3`, `returns: 2`, `salesPreorders: 1`, `inventory: 5`.
  - `overrides` is spread last, so a test only supplies the counts it cares about.

## Relationships
- Imports `GetShopWorkSummaryResponse` from `@api/schemas` for validation and the `ShopWorkSummary` type from `@types`.
- Neighbors `nav-badges.spec.ts` and `work-feed.spec.ts` sit in the same `tests/` folder and are the graph neighbors of this fixture file. The file itself doesn't show how they use it.

## Notes
- Overrides are also validated, because they are merged before `parse`. An override that violates the schema throws instead of producing a malformed fixture.
- The `overrides` parameter is typed as `ShopWorkSummary`, and the doc comment says "every count present unless the test says otherwise". Whether the type permits partial objects isn't visible in this file.
