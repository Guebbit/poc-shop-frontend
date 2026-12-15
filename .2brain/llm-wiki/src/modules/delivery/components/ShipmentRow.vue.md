---
source: src/modules/delivery/components/ShipmentRow.vue
generated_at: 2026-12-14T11:09:32.408564+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/ShipmentRow.vue

## Purpose
Renders one shipment inside a fulfillment order's card. It shows the shipment's number, status, tracking code, lines, dates, and lost-parcel details. It also offers the staff controls that the shipment's own `actions` flags allow: correct the tracking code inline, mark it delivered, or report it lost or damaged. Controls come from the server-provided `actions`, and the component does not re-derive those rules.

## Key elements
- **Props**: `shipment: Shipment`, and optional `orderAddress` (the order's shipping address as one line).
- **Emit `moved`**: fired after a write succeeds, so the owning page can re-read the order.
- **`redirectedFrom`** (computed): the formatted shipment destination, shown only when it differs from `orderAddress`. It is rendered as the "sent to" line.
- **`trackingDraft`** (ref): text of the tracking field, seeded once from `shipment.trackingCode`.
- **`trackingChanged`** (computed): true when the trimmed draft is non-empty and differs from the current code. It gates the save button.
- **`run(move, success)`**: shared write wrapper. It clears the row error, calls the store, toasts the success message, and emits `moved`. On failure it calls `reportRowError`.
- **`saveTracking`**: calls `deliveryStore.editTracking(id, trimmedDraft)`.
- **`markDelivered`**: calls `deliveryStore.deliver(id)`.
- **`offerDeliver`** (computed): reads `shipment.actions.deliver`.
- **`lostOpen`** (ref): controls the `ReportLostDialog`.
- **`STATUS_COLOR`**: maps `shipped`, `delivered` and `lost` to chip colours `info`, `success` and `error`.
- **Template sections**:
  - a header with number, status chip, an "awaiting tracking" chip and the tracking code;
  - the line items;
  - shipped and delivered dates;
  - a lost block (reason, reported date, buyer message, and staff note);
  - the tracking edit form (`actions.update`);
  - the deliver button;
  - the report-lost button (`actions.markLost`);
  - an `InlineErrorAlert`.

## Relationships
- **`src/modules/delivery/store.ts`**: `useDeliveryStore` (imported as `../store.ts`) supplies `editTracking`, `deliver` and the `loading` flag. `loading` disables the buttons so calls cannot race.
- **`src/modules/delivery/components/ReportLostDialog.vue`**: embedded with `v-model="lostOpen"` and the `shipment`. Its `reported` event is re-emitted as `moved`.
- **`src/modules/delivery/components/FulfillmentOrderCard.vue`**: the parent that hosts this row, per the module doc. It presumably supplies `orderAddress` and handles `moved`, but that wiring is not visible here.
- **`src/modules/delivery/tests/shipment-row.spec.ts`**: tests this component. The `data-test` attributes on the elements are the hooks they would use.
- **`src/modules/delivery/index.ts`** and **`src/infrastructure/utils/logger.ts`**: listed as graph neighbors, but this file does not import them directly.
- Other imports: `useBlockingError`, `formatAddressLine` and `formatDateTime` from infrastructure utils; `InlineErrorAlert` from the UI molecules; `useNotificationsStore` from `@guebbit/vue-toolkit`; `vue-i18n`; and `pinia`.

## Notes
- `trackingDraft` is read once from the prop and is not re-synced if `shipment.trackingCode` changes later. An eslint-disable comment marks this as intentional.
- Errors (a lost race, a refusal) are shown in the row's own `InlineErrorAlert` rather than as toasts. Successes are toasted.
- The lost message is shown to everyone who sees the row. The lost note appears in a dimmed style and is described in the module doc as staff-only. Nothing in this file gates it by role, so any such filtering must come from the data.
- The module doc says the arrival button appears only while the server reports every unit still open. This is expressed solely through `actions.deliver`.
- All user-facing text uses `shipment-row.*` i18n keys.
