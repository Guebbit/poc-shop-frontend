---
source: src/modules/delivery/components/ShipItemsDialog.vue
source_sha256: f7ccffe31cfa26bc5d39e5816743489636eade87dabc3fe23e32485cf5cf150c
context_sha256: db700de5a307bcd0e52dd6c3d886cfddd699653587b898fc755df496223f69e8
generated_at: 2026-12-14T11:08:55.928162+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/ShipItemsDialog.vue

## Purpose
A dialog that lets staff cut a shipment from a single fulfillment order. They choose a quantity for each line that can still ship (defaulting to everything remaining) and optionally enter a tracking code. The dialog makes the ship call itself and reports the outcome in place. The server re-checks every limit, so the form only prevents obviously impossible input.

## Key elements
- **Props / model / emit**: takes `fulfillmentOrder: FulfillmentOrder`, a required `v-model` boolean (`isOpen`) for open state, and emits `shipped` after a shipment is recorded.
- **`quantities`**: a `Record<string, string>` of quantity strings keyed by product id.
- **`trackingCode`**: the carrier's handle on the shipment. The input has `maxlength="100"`.
- **`lines`** (computed): `shippableLines(fulfillmentOrder.lines)`, which are the lines that can still ship.
- **`verdict`** (computed): `readShipLines(lines, quantities)`. It reports `valid` and the `lines` payload to send.
- **`canSubmit`** (computed): true when not `loading`, `verdict.valid` is true and `fulfillmentOrder.actions.ship` is truthy.
- **`watch(isOpen)`**: on every open, re-seeds each quantity with `String(remaining)`, clears the tracking code and clears any error. It does not run on mount, because one instance may serve a list.
- **`submit`**: wrapped in `singleFlight`. It clears the error and calls `deliveryStore.ship(id, { lines, trackingCode? })`. The tracking code is trimmed and omitted when empty. On success it shows a toast (`ship-items-dialog.success`), closes the dialog and emits `shipped`. On failure it calls `reportShipError`.
- **Template**: a `DialogShell` (width `DIALOG_MAX_WIDTH.form`) containing a form. The form has one number `v-text-field` per line (min 0, max `remaining`, with a remaining-quantity hint), an inline "invalid lines" message, the tracking field, an `InlineErrorAlert`, and Cancel and Ship buttons.
- **`data-test` hooks**: `ship-items-dialog`, `ship-quantity-<productId>`, `ship-lines-invalid`, `ship-tracking-code`, `ship-items-error`, `ship-cancel`, `ship-submit`.

## Relationships
- **`src/modules/delivery/store.ts`**: `useDeliveryStore` supplies `ship()` and the `loading` flag, which is read through `storeToRefs`.
- **`src/modules/delivery/domain/index.ts`** and **`src/modules/delivery/domain/ship-lines.ts`**: `shippableLines` and `readShipLines` are imported from `../domain` and hold the line filtering and quantity validation logic. This file only consumes them.
- **`src/modules/delivery/components/FulfillmentOrderCard.vue`** and **`src/modules/delivery/index.ts`**: graph neighbors, but this file does not import them. The visible code only shows that the owning page listens for `shipped` to re-read the order.
- **`src/modules/delivery/tests/ship-items-dialog.spec.ts`**: the test spec for this component.
- **Other dependencies**: the `FulfillmentOrder` type (`@types`), `DialogShell`, `InlineErrorAlert`, `useBlockingError`, `singleFlight` and `DIALOG_MAX_WIDTH` come from `@types`, `@/ui` and `@/infrastructure`. Toasts use `useNotificationsStore` from `@guebbit/vue-toolkit`.

## Notes
- Errors from the ship call (409, 422, step-up failure) are shown inline next to the form through `useBlockingError`, not as toasts. Only success uses a toast.
- Submit is protected twice: `canSubmit` disables the button while any delivery call is loading, and `singleFlight` ignores repeat calls while one is in flight.
- The ship button is also disabled when the order's `actions.ship` is falsy.
