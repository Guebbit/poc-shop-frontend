---
source: src/modules/delivery/components/ShipmentPanel.vue
source_sha256: 83c705dbf3b1995b496bf5f5d8147aa0e7b4cbb35ba85b372be31b02e877ff0c
context_sha256: d2a889ce11ba9f635dbb27bc84b6ba2426fc60aa71e493b176cab23082295040
generated_at: 2026-12-19T11:24:20.658409+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/ShipmentPanel.vue

## Purpose
The shipping section of an order page. It lists the order's fulfillment orders as cards, each with its own shipments. It shows an "arrives in N shipments" hint when there are several. It also offers the one order-level control, "Mark in progress", which appears when the order's own `actions.process` allows it. Every other control lives on the record it acts on. The panel itself derives no lifecycle rules.

## Key elements
- **Two script blocks.** A plain `<script>` sets `name: 'ShipmentPanel'` for devtools and `<KeepAlive>`. `<script setup>` holds the logic.
- **Props**
  - `orderId` (required): the order whose fulfillment is shown.
  - `canStart` (optional): the order's `actions.process` flag, which controls the start button.
  - `shippingAddress` (optional): the order's address as one line. It is passed to each card as `order-address`.
- **Emit `moved`:** tells the parent page to re-read the order.
- **`fulfillmentOrders` / `shipments` (computed):** the store lists filtered to `record.orderId === orderId`. The store lists are shared across orders, so this keeps a late response for a previous order from rendering.
- **`arrivesInCount` (computed):** the result of `shipmentCount(...)`, or 0 when it is below 2. The count line is rendered only when this is non-zero.
- **`shipmentsOf(id)`:** the shipments cut from one fulfillment order, in server order.
- **`markStarted()`:**
  1. Clears the panel error.
  2. Calls `deliveryStore.process(orderId)`.
  3. Calls `fetchFulfillmentForOrder(orderId)`.
  4. Toasts `shipment-panel.started` and emits `moved`.
  5. On failure, reports the error through `useBlockingError`.
- **`watch(() => orderId, …, { immediate: true })`:** fetches the fulfillment on mount and whenever `orderId` changes. Failures go to `useAmbientError` as a toast.
- **Template:**
  - A `v-card` with a title and an `InlineErrorAlert` for `panelError`.
  - The optional count line.
  - A list of `FulfillmentOrderCard`s, or an empty-state message.
  - The `mark-started` button, shown only when `canStart` is set. It is disabled while the store's `loading` is true.
  - `data-test` hooks: `shipment-panel`, `shipment-panel-error`, `shipment-count`, `shipment-panel-empty`, `mark-started`.

## Relationships
- **`src/modules/delivery/store.ts` (`useDeliveryStore`):** supplies `fulfillmentOrders`, `shipments` and `loading`, and the `process` and `fetchFulfillmentForOrder` actions.
- **`src/modules/delivery/domain/index.ts`:** supplies `shipmentCount`, used for the "arrives in" hint. `src/modules/delivery/domain/ship-lines.ts` is a graph neighbor but is not imported directly by this file.
- **`src/modules/delivery/components/FulfillmentOrderCard.vue`:** rendered once per fulfillment order. It receives `fulfillment-order`, `shipments` and `order-address`. Its `@moved` event is re-emitted as this panel's `moved`. Per the code comment, cards re-read through the store on their own moves.
- **`src/modules/delivery/tests/shipment-panel.spec.ts`:** the component's test file.
- **`src/modules/delivery/index.ts` (module entry):** a graph neighbor of this file, but this file does not import it.
- **`src/infrastructure/utils/logger.ts`:** a graph neighbor, but this file does not use it. Error handling goes through `use-blocking-error`, `use-ambient-error` and `InlineErrorAlert`.
- **External:** `@guebbit/vue-toolkit` (`useNotificationsStore`), `vue-i18n` and `pinia`.

## Notes
- The panel is reused across orders without a remount, which is why the lists are filtered by `orderId`.
- `canStart` is the order's own `actions.process`, not a shipment permission. `start:Shipment` is a different permission key.
- Errors are split by kind. A refusal to start is shown inline in the panel. Background read failures are toasted.
- The `@module` doc comment ends mid-sentence ("The").
