---
source: src/modules/returns/tests/record-withdrawal-dialog.spec.ts
source_sha256: 9b614858d100b354c719f04e8a17048fedcb05ce403ef29f7c2f497550fcdaf2
context_sha256: 8e46ffe1c53aeb708ca52c3d737052ee62933784a8171a73f2712429681d5f5b
generated_at: 2026-12-14T12:37:43.303084+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/record-withdrawal-dialog.spec.ts

## Purpose
Vitest spec for `RecordWithdrawalDialog`, the dialog for recording a withdrawal the buyer stated outside the shop. It checks that a day and a channel are both required, that the day can't be in the future, and that the payload sent is an instant plus the channel. The store's `openReturn` is spied. The step-up prompt belongs to the http layer, so this file doesn't cover it.

## Key elements
- `wireModulesIntoCore()`: called at module load to set up the module wiring the tests need.
- `mountDialog()`: spies `useReturnsStore().openReturn` to resolve `aReturn()`. It mounts the dialog open with `orderId: 'o1'`, using the vuetify and i18n plugins. `VDialog` is stubbed as a plain `<div><slot /></div>`, and the wrapper is attached to `document.body`. It returns `{ wrapper, openReturn }`.
- `fill(wrapper, day, channel)`: sets the `[data-test=stated-at-date] input` value, emits `update:modelValue` on the `VSelect` via `emitOn`, then flushes promises.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- Tests in `describe('RecordWithdrawalDialog')`:
  - **Happy path:** filling `2026-01-02T03:04` with channel `phone` and submitting calls `openReturn` with `{ orderId: 'o1', reason: 'withdrawal', requestedAt: <local date as ISO string>, statedVia: 'phone' }`. The dialog also emits `recorded` once.
  - **Validation (`it.each`):** `openReturn` is not called and `recorded` is not emitted when the day is missing, the channel is missing, or the day is in the future (`2999-01-01T00:00`).
  - **Refusal:** when `openReturn` rejects with `aProblem(409, [{ code: 'RETURN_WINDOW_CLOSED', ... }])`, the message appears in `[data-test=record-withdrawal-error]` and `recorded` is not emitted.

## Relationships
- `src/modules/returns/components/RecordWithdrawalDialog.vue`: the component under test. The spec drives it through the `data-test` hooks `stated-at-date`, `record-withdrawal-form` and `record-withdrawal-error`, and through its `modelValue` and `orderId` props.
- `src/modules/returns/store.ts`: provides `useReturnsStore`, whose `openReturn` action is spied and mocked.
- `src/modules/returns/tests/return-fixtures.ts`: provides `aReturn()`, the resolved value of the mocked `openReturn`.
- `tests/support/unit/fixtures.ts`: provides `aProblem`, which builds the rejected 409 problem.
- `tests/support/unit/mounted-vm.ts`: provides `emitOn`, used to set the `VSelect` value.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.

## Notes
- The expected `requestedAt` is built with `new Date(2026, 0, 2, 3, 4).toISOString()`. The `datetime-local` input is therefore read as local time and converted to a UTC instant.
- The channel is set by emitting on the `VSelect` instead of interacting with the DOM.
- Values seen in the tests: `phone`, `email`, `letter` and `other`.
