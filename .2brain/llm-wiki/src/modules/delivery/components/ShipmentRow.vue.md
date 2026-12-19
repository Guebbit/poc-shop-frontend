---
source: src/modules/delivery/components/ShipmentRow.vue
source_sha256: b239ff1a13d6f4f499c79aa4b10145846fc424e526419cc334327653f6a51343
context_sha256: de3bf0a24f4f2fbd458aa3e1882dfaacfd109760d05b9e60f7b2d9112fe7818e
generated_at: 2026-12-19T11:24:36.737346+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/ShipmentRow.vue

## Purpose
Renders one shipment inside a fulfillment order's card: its lines, status, tracking code, dates, and any lost/redirect details. It also offers the staff controls that the shipment's own `actions` flags allow: correct the tracking code inline, mark delivered, or report lost/damaged. Controls come from the server-provided `actions`, not from rules re-derived in the component.

## Key elements
- **Props**: `shipment` (`Shipment`) and optional `orderAddress` (the order's shipping address as one line).
- **Emit `moved`**: fired after a successful write so the owning page re-reads the order.
- **`redirectedFrom`** (computed): formats `shipment.destination` and returns it only when it differs from `orderAddress`. The template shows it as "sent to".
- **`trackingDraft`** (ref): the tracking input's text. It is seeded once from `shipment.trackingCode`, and an eslint-disable comment marks that as intentional.
- **`trackingChanged`** (computed): true when the trimmed draft is non-empty and differs from the current code. It gates the save button.
- **`offerDeliver`** (computed): reads `shipment.actions.deliver`.
- **`lostOpen`** (ref): controls the `ReportLostDialog` visibility.
- **`STATUS_COLOR`**: maps `shipped`/`delivered`/`lost` to `info`/`success`/`error` for the status chip.
- **`run(move, success)`**: shared write wrapper. It clears the row error, calls the store, toasts the i18n success key, emits `moved`, and routes failures to `reportRowError`.
- **`saveTracking` / `markDelivered`**: call `deliveryStore.editTracking(id, trimmedCode)` and `deliveryStore.deliver(id)` through `run`.
- **Template**:
  - A `<li data-test="shipment-row">` holds the number, the status chip, an "awaiting tracking" chip, and the tracking code.
  - Below those it lists lines, shipped/delivered dates, and a lost block (reason, buyer-facing message, staff note).
  - The tracking form shows only when `actions.update` is set, the deliver button when `offerDeliver` is true, and the report-lost button when `actions.markLost` is set.
  - An `InlineErrorAlert` shows the row's blocked state.

## Relationships
- **`src/modules/delivery/store.ts`**: uses `useDeliveryStore` for `editTracking` and `deliver`. It reads `loading` through `storeToRefs` and disables the buttons while any call is in flight.
- **`src/modules/delivery/components/ReportLostDialog.vue`**: embedded with `v-model="lostOpen"` and the `shipment`. Its `reported` event is re-emitted as `moved`.
- **`src/modules/delivery/components/FulfillmentOrderCard.vue`**: the owning card. It is the parent that listens for `moved` and supplies `orderAddress`.
- **`src/modules/delivery/tests/shipment-row.spec.ts`**: tests this component. The `data-test` attributes are its hooks.
- **`src/modules/delivery/index.ts`** and **`src/infrastructure/utils/logger.ts`**: they are graph neighbors, but this file's visible code has no direct interaction with either.
- Also uses `useBlockingError`, `formatAddressLine`/`formatDateTime`, `InlineErrorAlert`, vue-i18n, and `useNotificationsStore` from `@guebbit/vue-toolkit`.

## Notes
- Only the `deliver` flag gets a local computed alias; `update` and `markLost` are read straight from `shipment.actions` in the template.
- Errors from `run` stay in this row via `useBlockingError` and are not toasted. Only successes are toasted.
- `trackingDraft` is not re-synced if `shipment.trackingCode` changes after setup.
- The file's header comment says the arrival button appears only while the server reports every unit on the parcel as still open. The component simply follows `actions.deliver`.
