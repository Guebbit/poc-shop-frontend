---
source: src/modules/delivery/components/HoldDialog.vue
source_sha256: 9c636546b40f5191331cd51fb0af5054025cdebba87746b9b1909bbdee25cf97
context_sha256: c9d1e8d6bf6f16668a22d8d64dae6da8562dd322032eac728fb1045e884eefd2
generated_at: 2026-12-14T11:08:00.312383+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/HoldDialog.vue

## Purpose
A dialog that lets staff place a single fulfillment order on hold. Staff choose a reason and may add an internal note and a separate message for the buyer. The component makes the store call itself and reports success or failure in place.

## Key elements
- **Props:** `fulfillmentOrder` is the order being held.
- **`v-model` (`isOpen`):** required boolean that controls whether the dialog is open.
- **Emit `held`:** fired after the hold succeeds, so the owning page can re-read the order.
- **`REASONS` / `reasonOptions`:** built from `Object.values(HoldFulfillmentOrderRequestReason)`, which is the staff-facing enum and has no `awaiting_stock`. Titles come from the i18n keys `hold-dialog.reason-<reason>`.
- **Form state:** `reason` (undefined until chosen, deliberately without a default), `note` (max 1000 characters, for staff), and `message` (max 500 characters with a counter, sent to the buyer).
- **`useBlockingError()`:** provides `holdError`, `reportHoldError` and `clearHoldError`. The error is shown through `InlineErrorAlert`.
- **`watch(isOpen)`:** each time the dialog opens, it resets the form and clears the error.
- **`submit`:**
  - Does nothing if no reason is selected.
  - Otherwise calls `deliveryStore.hold(id, { reason, note?, message? })`. `note` and `message` are trimmed and left out when empty.
  - On success it shows a toast with `hold-dialog.success`, closes the dialog and emits `held`.
  - On failure it reports the error into the inline alert.
- **Template:** a `DialogShell` (width `DIALOG_MAX_WIDTH.form`) holding a form with a reason select, the note and message textareas, an error alert, and Cancel and Hold buttons. The Hold button is disabled while `loading` is true or no reason is chosen. Elements carry `data-test` attributes such as `hold-reason`, `hold-note`, `hold-message`, `hold-submit` and `hold-error`.

## Relationships
- **`src/modules/delivery/store.ts`:** supplies `useDeliveryStore`. The dialog calls `hold` and reads the shared `loading` flag through `storeToRefs`.
- **`src/modules/delivery/enums.ts`:** supplies `HoldFulfillmentOrderRequestReason`, the source of the selectable reasons.
- **`src/modules/delivery/components/FulfillmentOrderCard.vue`:** a related component in the same module. This file does not show how the two interact.
- **`src/modules/delivery/index.ts`:** the module's entry point. This file does not show what it does with the dialog.
- **`src/modules/delivery/tests/hold-dialog.spec.ts`:** the test spec for this component.
- **`src/infrastructure/utils/logger.ts`:** appears as a graph neighbor, but this file does not use it directly.
- Other imports are `DialogShell`, `InlineErrorAlert`, `use-blocking-error` and `DIALOG_MAX_WIDTH` from shared UI and infrastructure code. Toasts come from `useNotificationsStore` in `@guebbit/vue-toolkit`.

## Notes
- The `note` and `message` fields are different on purpose. The note is for staff only, while the message is the text the buyer reads (it is mailed with the hold).
- `awaiting_stock` is excluded because only stock allocation sets it.
- `loading` is true while any delivery store call is in flight, not just this one.
