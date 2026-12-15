---
source: src/modules/delivery/tests/delivery-fixtures.ts
source_sha256: ed0823382a8d0a56e80a1190b9d6e6642e89479259b89f6025ca94d05b000e89
context_sha256: 69e7e76fc761c83060d3eed2e57625f49b028d5457fae5905c8b0216c00fa79d
generated_at: 2026-12-14T11:11:21.184091+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/delivery-fixtures.ts

## Purpose
Typed factory functions that build valid test data for the delivery module: fulfillment orders, shipments, and the preorder board's rows and summaries. Each factory validates its default body against the generated API response schema, in the same way as the factories in `tests/support/unit/fixtures.ts`. The preorder summary lives here instead of in `inventory` because `inventory` depends on `delivery`.

## Key elements
- `aPreorderFulfillmentOrder(overrides?)`: returns a `PreorderFulfillmentOrder`, one waiting fulfillment order of a paid order (status `on_hold`, state `waiting`, one line, hold reason `awaiting_stock`). It is validated against the `items` element of `ListPreorderFulfillmentOrdersResponse`.
- `aFulfillmentOrder(overrides?)`: returns a `FulfillmentOrder`, a physical, open order with one line and nothing shipped. All `actions` flags (`ship`, `fulfill`, `hold`, `release`) are `false`. It is validated against `GetFulfillmentOrderResponse`.
- `aShipment(overrides?)`: returns a `Shipment` with status `shipped`, one line, and `forced` and `awaitingTracking` both `false`. All `actions` flags (`deliver`, `update`, `markLost`) are `false`. It is validated against `GetShipmentResponse`.
- `aPreorderSummary(overrides?)`: returns a `PreorderProductSummary` with 3 paid units, all waiting, and zero allocated, shipped, canceled and late. It is validated against the `items` element of `SummarizePreorderFulfillmentOrdersResponse`.

Every factory takes `Partial<T>` overrides, which are spread last so they replace the defaults.

## Relationships
- Imports `contractBody` from `tests/support/unit/orval-fixture-schema.ts` to check each default body against its generated schema.
- Imports the response schemas from `@api/schemas` and the domain types from `@types`.
- Used as shared test data by the delivery specs in the same folder: `fulfillment-order-card`, `hold-dialog`, `preorder-fulfillment-table`, `report-lost-dialog`, `ship-items-dialog`, `ship-lines`, `shipment-panel`, `shipment-row` and `store`.

## Notes
- The defaults are placeholder values such as ids `fo1`, `o1`, `s1` and `p1`. A spec that needs distinct records must override the ids itself.
- The `contractBody` import uses a relative path with a `.ts` extension, not an alias.
