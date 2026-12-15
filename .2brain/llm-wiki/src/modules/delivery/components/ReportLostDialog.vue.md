---
source: src/modules/delivery/components/ReportLostDialog.vue
source_sha256: 73b71370cb9f09c19977f1e4587a373df63b990037cdcda2307fed533149c0ad
context_sha256: a73c16de4f83efc8d107ee713301af781e60e5a1bf836a0047cc793bbfc11ba3
generated_at: 2026-12-14T11:08:38.229673+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/ReportLostDialog.vue

## Purpose
A dialog for staff to report a shipment as lost or damaged in transit. It collects a reason, an optional staff-only note, and an optional message that is shown to the buyer and mailed to them. The dialog makes the store call itself and reports the outcome in place, with a toast on success and an inline error on failure.

## Key elements
- **Props**: `shipment: Shipment`, the shipment that did not arrive. Its `id` is sent to the store and its `number` appears in the title.
- **`v-model`** (`isOpen`): required boolean controlling visibility.
- **Emit `reported`**: fired after the loss is recorded, so the owning page can re-read the order.
- **`REASONS` / `reasonOptions`**: built from `Object.values(ShipmentLostReason)`. Titles are translated with `report-lost-dialog.reason-<reason>`.
- **Form state**:
  - `reason` starts `undefined`, with no default.
  - `note` is staff-only, with `maxlength` 1000.
  - `message` is for the buyer, with `maxlength` 500 and a counter.
- **`watch(isOpen)`**: resets all three fields and clears the error each time the dialog opens.
- **`submit()`**:
  - Does nothing if no reason is chosen.
  - Calls `deliveryStore.markLost(shipment.id, { reason, note?, message? })`. `note` and `message` are trimmed and omitted if empty.
  - On success it shows a toast via `addMessage`, closes the dialog and emits `reported`.
  - On failure it passes the error to `useBlockingError().report`, which is shown by `InlineErrorAlert`.
- **Template**: a `DialogShell` at `DIALOG_MAX_WIDTH.form` containing a title, a `v-select`, two `v-textarea`s, the error alert, and Cancel and Report buttons. Report is disabled while `loading` is true or no reason is selected.

## Relationships
- `src/modules/delivery/store.ts`: `useDeliveryStore` supplies `markLost` and the `loading` flag, read via `storeToRefs`.
- `src/modules/delivery/enums.ts`: `ShipmentLostReason` defines the selectable reasons.
- `src/modules/delivery/components/ShipmentRow.vue`: listed as a graph neighbor. This file does not import it, and the file shows no usage of it.
- `src/modules/delivery/index.ts`: listed as a graph neighbor. The file shows no direct interaction with it.
- `src/modules/delivery/tests/report-lost-dialog.spec.ts`: tests the dialog, using the `data-test` hooks (`report-lost-reason`, `-note`, `-message`, `-error`, `-cancel`, `-submit`).
- `src/infrastructure/utils/logger.ts`: listed as a neighbor but not imported here, and the file shows no use of it.
- Other imports (not graph neighbors): the shared UI pieces `DialogShell`, `InlineErrorAlert` and `DIALOG_MAX_WIDTH`, the `useBlockingError` helper, and `useNotificationsStore` from `@guebbit/vue-toolkit` for toasts.

## Notes
- The submit button's `loading` flag covers any delivery call in flight, not only this dialog's.
- The module header states that "damaged" means damaged in transit and never handed over.
- The staff note and the buyer message are separate fields. Only the buyer message is mailed and shown on the buyer's order.
- The form uses `novalidate`. The only gate is the disabled submit button plus the guard in `submit()`.
