---
source: src/modules/delivery/components/FulfillmentOrderCard.vue
source_sha256: 78d1af1c5be04aa5c18ff0bb1598b7400e1ebfd77bb7c97cbd59bbd4400d8b82
context_sha256: c049213b0106e9aa3c456ee4c117bb1417377bc2b3a0f44daaea2cca0f248d9b
generated_at: 2026-12-19T11:24:03.100608+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/FulfillmentOrderCard.vue

## Purpose
A card for one fulfillment order, meaning a group of order lines that leave together, laid out like Shopify's admin. It shows the status, hold information, promised and expected dates, per-line progress (shipped, canceled, remaining) and the shipments cut from it. It also provides the action buttons the server allows. The component only informs the buyer and asks them nothing.

## Key elements
- **Props**: `fulfillmentOrder`, `shipments` (this order's shipments, oldest first) and an optional `orderAddress` that is passed to each shipment row.
- **Emit `moved`**: fires after any successful move, so the owning page can re-read the order.
- **`offerShip`**: reads `fulfillmentOrder.actions.ship`. The server decides whether the button shows.
- **`statusLabel`**: shows "Delayed" instead of the on-hold status when there is no `holdReason` and `holdNotice` is not `awaiting_stock`. This keeps staff's reason from reaching a buyer.
- **`hasNoDateYet`**: true when `agreedAt` is set but `expectedAt` is not. This is a preorder whose release date was cleared.
- **`promisedDate`**: returns `agreedAt` only when `expectedAt` differs from it, or is gone.
- **`run(move, success)`**: runs a dialog-less write. It clears the card error, calls the store, toasts the success key and emits `moved`. On failure it reports the error through `useBlockingError`.
- **`markFulfilled` / `release`**: call `deliveryStore.fulfill` and `deliveryStore.release` through `run`.
- **Template**:
  - Header chips: title, status, a digital kind, and the hold reason.
  - Hold notice: either an awaiting-stock line or a warning alert.
  - Text lines: hold message, hold note, expected date, no-date-yet, promised date and last notice time.
  - Cancel reason: shown as a chip.
  - Lines list: each line shows shipped/quantity, plus a canceled count when it is above 0.
  - Buttons: ship, fulfill, hold and release, each shown only when its `actions` flag is set.
  - Output: an `InlineErrorAlert`, the `ShipmentRow` list, and the two dialogs.

## Relationships
- **`src/modules/delivery/store.ts`**: `useDeliveryStore` supplies `fulfill` and `release`. Its `loading` flag, read through `storeToRefs`, disables every button so calls cannot race.
- **`src/modules/delivery/components/HoldDialog.vue`**: opened by the hold button via `holdOpen` and bound with `v-model`. Its `held` event re-emits `moved`.
- **`src/modules/delivery/components/ShipItemsDialog.vue`**: opened by the ship button via `shipOpen` and bound with `v-model`. Its `shipped` event re-emits `moved`.
- **`src/modules/delivery/components/ShipmentRow.vue`**: rendered once per shipment. It receives `shipment` and `order-address`, and its `moved` event is forwarded.
- **`src/modules/delivery/tests/fulfillment-order-card.spec.ts`**: the matching spec. The template carries many `data-test` attributes.
- **`src/infrastructure/utils/logger.ts`, `src/infrastructure/utils/single-flight.ts`, `src/modules/delivery/components/ShipmentPanel.vue`, `src/modules/delivery/index.ts`**: this file does not import them, and the content shows no direct interaction.

## Notes
- Buttons are driven entirely by `fulfillmentOrder.actions`. The component does no eligibility checks of its own, and the server refuses moves that do not apply.
- The ship and hold flows handle their own errors inside their dialogs. Only fulfill and release use the card's `cardError`.
- The expected and no-date lines are hidden when the status is `closed`.
- Hold-reason, hold-notice, cancel-reason and status labels come from i18n keys built from the record's values, such as `fulfillment-order-card.status-${status}`.
