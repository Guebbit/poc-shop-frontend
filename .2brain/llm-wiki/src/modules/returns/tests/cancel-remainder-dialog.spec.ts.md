---
source: src/modules/returns/tests/cancel-remainder-dialog.spec.ts
source_sha256: ca3421eb4115fba0cac8a178809455f0c2118a50a44bb874a5fedba401711e56
context_sha256: 4b7f50c26d390485db916930765257b7bfe0e4f17e19b57b8ef5a40cc83f0967
generated_at: 2026-12-14T12:37:16.447537+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/cancel-remainder-dialog.spec.ts

## Purpose
Vitest spec for `CancelRemainderDialog.vue`, the confirm step for cancelling the part of an order that has not shipped. It mounts the real dialog and checks what it displays (the server-computed refund), what each caller sends (buyer, staff, staff recording a buyer's withdrawal), and that a refusal stays inside the dialog.

## Key elements
- `OPTION`: a `CancelableFulfillmentOrder` fixture (`fo2`, one "Mug", refund `12.50`, shipping refund `0.00`, `cancel: true`).
- `mountDialog(mode, option = OPTION)`: mounts the dialog open with Vuetify and i18n plugins. It stubs `VDialog` with a plain `<div><slot /></div>`. It spies on `useReturnsStore().openReturn`, resolving to `aReturn({ kind: 'cancellation', status: 'closed' })`. It returns `{ wrapper, openReturn }`.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- `describe('what the dialog shows')`:
  - Lines and refund are listed.
  - The shipping line appears only when `shippingRefund` is non-zero.
  - The note field is shown to staff only.
- `describe('what it sends')`:
  - Buyer: `reason: 'withdrawal'`. It then emits `canceled` once and `update:modelValue` with `false`.
  - Staff: `reason: 'other'` with the trimmed note.
  - A rejected `openReturn` (`RETURN_NOTHING_TO_CANCEL`) shows the error in the dialog. It emits neither `canceled` nor `update:modelValue`.
- `describe('staff recording the buyer's withdrawal')`:
  - After the as-withdrawal tick, a stated date and a channel (set on the `VSelect`), the call carries `reason: 'withdrawal'`, `requestedAt` and `statedVia: 'email'`.
  - An incomplete statement sends nothing.
  - Buyers don't see the tick.

## Relationships
- `src/modules/returns/components/CancelRemainderDialog.vue`: the component under test. Its `data-test` hooks (`cancel-remainder-*`, `stated-at-date`) and its props (`modelValue`, `orderId`, `currency`, `option`, `mode`) and events (`canceled`, `update:modelValue`) are what the tests rely on.
- `src/modules/returns/store.ts`: provides `useReturnsStore`. Only `openReturn` is spied, and the call payloads are asserted.
- `src/modules/returns/tests/return-fixtures.ts`: `aReturn` builds the mocked `openReturn` result.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs once at import time, before the tests.
- `tests/support/unit/mounted-vm.ts`: supplies `nextRenderTick`, which the promise-chain tests use to wait after a click. It also supplies `emitOn`, which fires `update:modelValue` on the `VSelect`.

## Notes
- The tests use two styles. The first group uses `.then()` chains with `nextRenderTick`. The withdrawal group uses `async`/`await` with `flushPromises`.
- The channel is set by emitting `update:modelValue` on the `VSelect` rather than by interacting with its UI.
- The expected `requestedAt` is built with local-time `new Date(2026, 0, 2, 3, 4)`, which matches the `datetime-local` style input value `2026-01-02T03:04`.
- `nextRenderTick` and `emitOn` come from the same module but are imported on separate lines.
