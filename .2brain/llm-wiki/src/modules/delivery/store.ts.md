---
source: src/modules/delivery/store.ts
source_sha256: 36a1619df5c339c70ab3c2cd27ccc44d102a5d7f06e91364138e42bda98d0aec
context_sha256: 912d4f86e1bf87e80094199fa1ef0d9bb678f43df7cfab57ca19def1e757d0b5
generated_at: 2026-12-14T11:11:14.748983+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/store.ts

## Purpose
Defines `useDeliveryStore`, the Pinia setup store for the delivery module. It holds shipping methods, the fulfillment orders and shipments of an order, and the preorder board data. Each action wraps one API call in `fetchAny` from the toolkit's `useStructureRestApi` so loading is tracked in one place.

## Key elements
- **`useDeliveryStore`** (export): `defineStore('delivery', …)` setup store.
- **State refs**:
  - `methods` – shipping methods the shop offers.
  - `shipToCountries` – countries the deployment ships to, copied from the shop module. It only narrows the address form's choices.
  - `fulfillmentOrders` and `shipments` – the lists for the order last read.
  - `preorderBoard` and `preorderBoardTotal` – one page of preorder fulfillment orders, plus the total row count.
  - `preorderSummaries` – per-product preorder unit counts by state.
- **`loading`**: comes from `useStructureRestApi`, keyed `'delivery'`.
- **`fetchPreorderBoard(query)`**: loads a page of preorder fulfillment orders. `cause` defaults to `'any'`.
- **`fetchPreorderSummaries()`**: pages through `summarizePreorderFulfillmentOrders` at the contract's maximum page size until the last page.
- **`fetchMethods()`**: calls `listShippingMethods` and `loadShop()` together, then fills `methods` and `shipToCountries`.
- **`readFulfillment(orderId)`** (internal): reads fulfillment orders and shipments together and replaces both lists. It has no loading wrapper of its own.
- **`rereadAfterWrite`**: re-reads fulfillment, then returns the write's response unchanged.
- **`fetchFulfillmentForOrder(orderId)`**: the public, `fetchAny`-wrapped form of `readFulfillment`.
- **`process(orderId)`**: admin action that calls `processOrder` (`paid → processing`). It stores nothing, so the caller re-reads the order.
- **`failKeyedWrite`**: error handler for keyed writes. It settles the idempotency key, does a best-effort re-read when appropriate, and always rethrows the original error.
- **`ship(fulfillmentOrderId, input)`**: admin action that cuts a shipment with a per-fulfillment-order `Idempotency-Key`. It re-reads the lists on success.
- **`fulfill(fulfillmentOrderId)`**: admin action for digital fulfillment orders, using its own idempotency-key keeper.
- The imports also cover `holdFulfillmentOrder`, `releaseFulfillmentOrder`, `updateShipment`, `deliverShipment` and `markShipmentLost`, plus the `HoldFulfillmentOrderRequest` and `MarkShipmentLostRequest` types. Their wrapper actions fall beyond the visible part of the file.

## Relationships
- **Components** (`FulfillmentOrderCard`, `HoldDialog`, `PreorderFulfillmentTable`, `ReportLostDialog`, `ShipItemsDialog`, `ShipmentPanel`, `ShipmentRow`, `ShippingSelector`) are graph neighbors, so they are the store's UI consumers. The ship, hold, report-lost and shipment dialogs and rows presumably drive the write actions, and `ShippingSelector` presumably the methods. `PreorderFulfillmentTable` presumably reads the board state.
- **`src/modules/delivery/composables/use-preorder-summaries.ts`** relates to the preorder summaries state and `fetchPreorderSummaries`.
- **`src/modules/delivery/index.ts`** is the module entry point and presumably re-exports the store.
- **Specs** (`fulfillment-order-card`, `hold-dialog`, `preorder-fulfillment-table`, `report-lost-dialog`, `ship-items-dialog`) are the tests for those components, which exercise the store.
- **External collaborators**: the store also calls `@api` (the endpoint functions) and `@/modules/shop` (`loadShop` and `shipToCountries`).

## Notes
- **Stale-response guard**: `tickets.take()` marks an era before each read. Results are written to state only if `claim.isSameEra()` still holds. The comments say a viewer change invalidates in-flight answers for the previous person.
- **Idempotency**: `ship` and `fulfill` keep one key per fulfillment order. A retry after a lost connection resends the same key, so the API replays the first answer instead of creating a second shipment. Any other outcome spends the key.
- **Re-read after refusal**: `failKeyedWrite` re-reads the order's fulfillment so the next click starts from server state. It skips the re-read when `keepsIdempotencyKey(error)` is true, since that is the same attempt. The re-read's own failure is swallowed so the original error is the one reported.
- **Quoted methods only**: the methods list is informational. The checkout re-prices the chosen method server-side, so this store never commits the shop to a price.
- **Empty until paid**: an order's fulfillment lists come back empty until the order is paid, not as a 404.
- **Preorder summaries** are fetched across pages and replaced whole.
