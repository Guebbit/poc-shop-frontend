---
source: src/modules/delivery/tests/fulfillment-order-card.spec.ts
source_sha256: 49d34eb0bc3942695d97cc8175a8ccfa1a5a4ab0372cabca5fad0e7a8fd1272f
context_sha256: 1b1aa12ac65867b797894a34388556b06400da0cea618e0be3dd4b30b7e45786
generated_at: 2026-12-14T11:11:41.992162+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/fulfillment-order-card.spec.ts

## Purpose
Vitest spec for `FulfillmentOrderCard.vue`, the per-fulfillment-order card. It mounts the real component with the delivery store's write methods spied on. It covers what each status shows, that every staff button comes from the record's own `actions`, and that a successful move is reported to the page. The dialogs' own forms are tested in `ship-items-dialog.spec.ts`.

## Key elements
- `mountCard(fulfillmentOrder, extra?)` — mounts the card with Vuetify and i18n plugins, `shipments` defaulting to `[]`, and `VDialog` stubbed to render its slot inline. Returns `{ wrapper, store }`.
- `beforeEach` — sets a fresh active Pinia and loads the `en` locale.
- `describe('what a card shows')`:
  - Status labels per status: open "Not shipped yet", in_progress "Partly shipped", on_hold "On hold", closed "Fulfilled", canceled "Cancelled".
  - Awaiting-stock hold: shows "Waits for stock" and offers no release.
  - Buyer-facing hold notices: `delayed` shows "Delayed", the notice text and the hold message, and never shows the reason or staff note. `check_address` asks the buyer to check the delivery address.
  - Staff view: "On hold" plus the hold reason chip, beside the notice.
  - Staff note, and the revised date (`expectedAt`) shown over the agreed one.
  - "No date yet" for a preorder that lost its date, while the promise is still shown. No such line for an order that never had a promised date.
  - Per-line "x of y shipped" and the cancelled count.
  - Digital marker.
  - Shipment rows.
- `describe('the buttons come from actions')`:
  - No buttons when no action is on.
  - Ship and hold are offered when `actions.ship` and `actions.hold` are true.
  - No ship button without `actions.ship`, whatever the status or kind.
  - `fulfill` calls `store.fulfill('fo1')`, and `release` calls `store.release('fo1')`. Each emits `moved` once.
  - A rejected `fulfill` shows the error in `fulfillment-order-error` and does not emit `moved`.
- `describe('a late preorder')` — starts with a check that the promised date is shown and that no question or answer button is offered. The visible content cuts off partway through this block.

## Relationships
- `src/modules/delivery/components/FulfillmentOrderCard.vue` — the component under test.
- `src/modules/delivery/store.ts` — provides `useDeliveryStore`. The spec spies on the store's `fulfill` and `release` methods.
- `src/modules/delivery/tests/delivery-fixtures.ts` — `aFulfillmentOrder` and `aShipment` build the test records.
- `tests/support/unit/wire-modules.ts` — `wireModulesIntoCore()` is called at module load.
- `tests/support/unit/mounted-vm.ts` — `nextRenderTick(wrapper)` is awaited after clicks so the DOM updates.

## Notes
- Elements are found through `data-test` attributes, for example `fulfillment-order-status` and `open-ship`.
- Staff and buyer views are driven by record fields: `holdReason` means the staff reading, `holdNotice` the buyer reading.
- Async tests return promise chains instead of using `async/await`.
