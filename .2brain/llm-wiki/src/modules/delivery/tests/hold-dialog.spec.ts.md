---
source: src/modules/delivery/tests/hold-dialog.spec.ts
source_sha256: d313e35d7e21e2780d4e6acbc243b2b76de1179e983cdc7a65127ad5acbc10b6
context_sha256: 4b7baddadcd72714710643ee89bc392ccb76dcb2d639761d30234328be20a793
generated_at: 2026-12-14T11:11:55.446121+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/hold-dialog.spec.ts

## Purpose
Vitest unit spec for `HoldDialog.vue`, the dialog staff use to place a fulfillment order on hold. It mounts the real component with `v-dialog` stubbed inline and the store's `hold` action spied. It checks that no hold is sent without a reason, that `awaiting_stock` is never offered, how the note and buyer message are sent, and that a refusal stays in the dialog.

## Key elements
- `openDialog()`: spies on `useDeliveryStore().hold` (resolving to `aFulfillmentOrder()`). It mounts `HoldDialog` with `modelValue: false`, then sets `modelValue: true`. It resolves to `{ wrapper, hold }`. Vuetify and i18n are installed as plugins, and `VDialog` is stubbed as `<div><slot /></div>`.
- `beforeEach`: sets a fresh active Pinia and loads the `en` locale.
- Tests in `describe('HoldDialog')`:
  - **Reason required**: the `[data-test=hold-submit]` button is disabled, and submitting the form does not call `hold`.
  - **Reason list**: the `VSelect` items are exactly `incorrect_address`, `high_risk` and `other`.
  - **Successful send**: after choosing `high_risk` and entering a note padded with spaces, `hold` is called with `('fo1', { reason: 'high_risk', note: 'check card' })`. The note is trimmed. The dialog emits `held` once and `update:modelValue` with `[false]`.
  - **Buyer message**: `[data-test=hold-message]` is sent as a trimmed `message`, separate from the staff `note`.
  - **Empty note and refusal**: `hold` is called with only `{ reason: 'other' }`. When `hold` rejects with `DELIVERY_NOT_HOLDABLE`, `[data-test=hold-error]` shows that text and `held` is not emitted.

## Relationships
- `src/modules/delivery/components/HoldDialog.vue`: the component under test, mounted with props `modelValue` and `fulfillmentOrder`.
- `src/modules/delivery/store.ts`: provides `useDeliveryStore`, whose `hold` action is spied on.
- `src/modules/delivery/tests/delivery-fixtures.ts`: `aFulfillmentOrder()` supplies the order prop (id `fo1`) and the mocked `hold` result.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load.
- `tests/support/unit/mounted-vm.ts`: `emitOn` drives the `VSelect` `update:modelValue` event, and `nextRenderTick` waits for re-render.
- Also uses `@/i18n` (`i18n`, `loadLocale`) and `@/ui/vuetify`.

## Notes
- The reason is chosen by emitting `update:modelValue` on the `VSelect` component, not by clicking a menu item.
- Optional fields (`note`, `message`) are omitted from the `hold` payload when empty. They are not sent as empty strings.
- The tests are written as returned promise chains rather than `async`/`await`.
