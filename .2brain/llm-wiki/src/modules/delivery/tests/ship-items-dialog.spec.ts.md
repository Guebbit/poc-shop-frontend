---
source: src/modules/delivery/tests/ship-items-dialog.spec.ts
source_sha256: 320978ccd5edef72e1f59ad548fda7ed4f82038e3f9651a01e88fc1e6bc4240f
context_sha256: a1af2ebcc92f35f75075e84b669557a63f5cbf9fe17bb5574cab203cb595d800
generated_at: 2026-12-14T11:12:30.612634+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/ship-items-dialog.spec.ts

## Purpose
Vitest spec for `ShipItemsDialog.vue`, the dialog staff use to cut a shipment from a fulfillment order. It mounts the real component with `v-dialog` stubbed to render inline and the store's `ship` action spied, so only the dialog's behavior is exercised. The line arithmetic is deliberately left to `ship-lines.spec.ts`.

## Key elements
- `SHIPPABLE`: a fixture fulfillment order (`aFulfillmentOrder`) with `ship: true`. Per its doc comment, it is an open group with one line, 2 units remaining, and the ordinary ship door on.
- `openDialog()`: spies on `useDeliveryStore().ship` (resolving `aShipment()`). It mounts the dialog closed and then sets `modelValue: true`, because opening is the transition that re-seeds the form. It resolves to `{ wrapper, ship }`.
- `beforeEach`: creates a fresh Pinia and loads the `en` locale.
- `describe('the quantities')`:
  - Quantities default to the remaining amount (`2`) and the field is labelled "Quantity of Shirt".
  - Submitting after typing `1` calls `ship('fo1', { lines: [{ productId: 'p1', quantity: 1 }] })`. It also emits `shipped` once and `update:modelValue` with `false`.
  - Typing `5` (more than remains) shows `ship-lines-invalid` and disables `ship-submit`.
- `describe('the tracking code')`:
  - The code is optional on an untracked method, and `'  TRK-1 '` is sent as `trackingCode: 'TRK-1'`.
  - Submit is never disabled, even on a tracked method, where the text "Express is tracked: add the code now" is shown.
- `describe('a refusal')`: a rejected `ship` (`DELIVERY_LINES_INVALID`) shows the message in `ship-items-error`. No `shipped` or `update:modelValue` event is emitted, so the dialog stays open.

## Relationships
- `src/modules/delivery/components/ShipItemsDialog.vue`: the component under test. It is mounted with props `modelValue` and `fulfillmentOrder`, and it is driven through `data-test` selectors and the form `submit` event.
- `src/modules/delivery/store.ts`: `useDeliveryStore().ship` is spied on and mocked. Tests assert the call arguments and never reach a real backend.
- `src/modules/delivery/tests/delivery-fixtures.ts`: supplies `aFulfillmentOrder` and `aShipment`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load.
- `tests/support/unit/mounted-vm.ts`: `nextRenderTick(wrapper)` is awaited after submits so async results render before assertions.
- Also uses the app's `i18n` and `loadLocale` from `@/i18n`, and the `vuetify` plugin from `@/ui/vuetify`.

## Notes
- `VDialog` is stubbed as `<div><slot /></div>` so the content renders inline.
- The tests are written as promise chains returned from `it`, rather than `async`/`await`.
- The assertions on the "Express is tracked" text and the product title "Shirt" depend on fixture data and English locale strings.
