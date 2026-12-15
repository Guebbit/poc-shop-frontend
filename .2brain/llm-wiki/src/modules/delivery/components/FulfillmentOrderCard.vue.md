---
source: src/modules/delivery/components/FulfillmentOrderCard.vue
generated_at: 2026-12-14T11:07:45.179607+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/FulfillmentOrderCard.vue

## Purpose
A card for one fulfillment order, meaning the group of order lines that ship together, laid out like Shopify's admin. It shows the status, hold reason and notices, expected and promised dates, per-line progress (shipped, canceled, remaining), and the shipments cut from the order. Buttons are shown only when the record's own `actions` flags allow them. The server is the authority and refuses actions that don't apply.

## Key elements
- **Props**: `fulfillmentOrder` (`FulfillmentOrder`), `shipments` (`Shipment[]`, oldest first), and optional `orderAddress`, which is passed down to each shipment row.
- **Emit `moved`**: fired after any successful move so the owning page can re-read the order.
- **`offerShip`**: computed from `fulfillmentOrder.actions.ship`.
- **`statusLabel`**: the status chip text. An `on_hold` order with no `holdReason` and a `holdNotice` other than `awaiting_stock` reads as "Delayed". Otherwise the label is `status-<status>`.
- **`hasNoDateYet`**: true when `agreedAt` is set but `expectedAt` is not, which happens when a preorder's release date was cleared.
- **`promisedDate`**: `agreedAt`, shown only when it differs from `expectedAt`.
- **`run(move, success)`**: shared helper for dialog-less writes. It clears the card error, calls the store, toasts the success message, emits `moved`, and on failure reports the error through `reportCardError`.
- **`markFulfilled` / `release`**: call `deliveryStore.fulfill` and `deliveryStore.release` through `run`.
- **`shipOpen` / `holdOpen`**: control the visibility of the two dialogs.
- **Template**:
  - Status, digital, and hold-reason chips.
  - An awaiting-stock line or a hold-notice alert.
  - Hold message and hold note.
  - Expected, no-date, promised, and last-notice lines.
  - A cancel-reason chip.
  - The list of lines with shipped, canceled, and quantity figures.
  - Ship, fulfill, hold, and release buttons.
  - An inline error alert and the shipment list.
  - The two dialogs.
  - Most elements carry `data-test` attributes.

## Relationships
- **`store.ts`** (`useDeliveryStore`, imported as `../store.ts`): supplies `fulfill` and `release`, plus the `loading` flag via `storeToRefs`. `loading` disables all buttons.
- **`HoldDialog.vue`**: bound with `v-model="holdOpen"` and given the fulfillment order. Its `held` event triggers `moved`.
- **`ShipItemsDialog.vue`**: bound with `v-model="shipOpen"` and given the fulfillment order. Its `shipped` event triggers `moved`.
- **`ShipmentRow.vue`**: rendered for each shipment with `shipment` and `order-address`. Its `moved` event is re-emitted.
- **Not used in this file**: `logger.ts`, `single-flight.ts`, and `ShipmentPanel.vue` appear as graph neighbors but are not imported here. `index.ts` and `fulfillment-order-card.spec.ts` are not referenced in this file's content. The spec presumably exercises the `data-test` hooks, but that isn't visible here.

## Notes
- Buyers never see staff's hold reason, so a held group without one shows as "Delayed" rather than as a hold status.
- The expected-date and no-date lines are hidden once the status is `closed`.
- The card's own error state covers only the dialog-less buttons (fulfill, release). The dialogs handle their own failures.
- The shop only informs the buyer, so no question is posed to them.
