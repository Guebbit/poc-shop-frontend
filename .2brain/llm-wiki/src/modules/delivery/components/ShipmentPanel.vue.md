---
source: src/modules/delivery/components/ShipmentPanel.vue
generated_at: 2026-12-14T11:09:14.318766+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/ShipmentPanel.vue

## Purpose
The "shipping corner" of an order page. It lists the order's fulfillment orders as cards (each with its own shipments), shows an "arrives in N shipments" line when relevant, and offers one order-level control: "Mark in progress", shown only when the parent passes `canStart`. All other controls live on the cards, driven by each record's own `actions`. The panel derives no lifecycle rules itself.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'ShipmentPanel'` for devtools and `<KeepAlive>`, alongside `<script setup>`.
- **Props**:
  - `orderId` (required): the order to show.
  - `canStart` (optional): the order's own `actions.process`, meaning `POST /orders/{id}/process` would be accepted.
  - `shippingAddress` (optional): the order's address as one line, passed down to cards.
- **Emit** `moved`: fired after the panel starts fulfillment, and re-emitted when a card emits `moved`. The parent should re-read the order.
- **`fulfillmentOrders` / `shipments`** (computed): the store's shared lists filtered to the current `orderId`.
- **`arrivesInCount`** (computed): uses `shipmentCount(...)` and returns the count only when it is 2 or more, otherwise 0, which hides the line.
- **`shipmentsOf(fulfillmentOrderId)`**: this order's shipments for one fulfillment order, in server order.
- **`markStarted()`**: clears the panel error, then runs `deliveryStore.process(orderId)`, then `fetchFulfillmentForOrder(orderId)`, then toasts `shipment-panel.started` and emits `moved`. A failure goes to `reportPanelError`.
- **`watch(() => orderId, …, { immediate: true })`**: fetches fulfillment on mount and on every `orderId` change. Failures are toasted through `useAmbientError()`.
- **Template**: a `v-card` (`data-test="shipment-panel"`) containing the title, an `InlineErrorAlert` for the panel error, the count line, a list of `FulfillmentOrderCard`s or an empty message, and the `mark-started` button (disabled while the store is `loading`).

## Relationships
- **`src/modules/delivery/store.ts`** (`useDeliveryStore`): source of `fulfillmentOrders`, `shipments` and `loading` (through `storeToRefs`). Provides `process` and `fetchFulfillmentForOrder`.
- **`src/modules/delivery/domain/index.ts`**: `shipmentCount` is imported from here. It is presumably re-exported from `src/modules/delivery/domain/ship-lines.ts`, which this file does not import directly.
- **`src/modules/delivery/components/FulfillmentOrderCard.vue`**: rendered once per fulfillment order. It receives `fulfillment-order`, `shipments` and `order-address`, and its `moved` event is forwarded.
- **`src/modules/delivery/tests/shipment-panel.spec.ts`**: the spec for this component. The `data-test` attributes are likely its hooks.
- **`src/modules/delivery/index.ts`** and **`src/infrastructure/utils/logger.ts`**: graph neighbors, but this file does not import or use them directly.

## Notes
- The store's lists are shared across orders, and the panel instance is reused when the route param changes. The computed filters on `orderId` stop a slow response for the previous order from rendering as the current one.
- Starting fulfillment uses `canStart` from the order's `actions.process`, not a shipment-level permission, because `start:Shipment` is a different key from the one that governs writing a shipment.
- Two error channels are used on purpose. A refusal from "start" appears inline in the panel through `useBlockingError`. Background fetch failures are toasts through `useAmbientError`, because those reads have no form to host an inline error.
- The panel also imports `InlineErrorAlert` (`@/ui/molecules/InlineErrorAlert.vue`) to display the inline error, and `useNotificationsStore` from `@guebbit/vue-toolkit` for toasts.
- The doc comment at the top of `<script setup>` ends mid-sentence ("The").
