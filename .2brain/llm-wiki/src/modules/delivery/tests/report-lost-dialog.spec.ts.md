---
source: src/modules/delivery/tests/report-lost-dialog.spec.ts
source_sha256: 4ffbd703ac11f5bd53cab48eb063c49bad701bd0bc89cbd34ff09d2f28683385
context_sha256: 1f74fa07ed59d8297f15b6d0d167bf74c79237ed9fc51bd46689f98c5c156371
generated_at: 2026-12-14T11:12:16.078255+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/report-lost-dialog.spec.ts

## Purpose
Vitest unit spec for `ReportLostDialog.vue`, the dialog staff use to report a parcel lost or damaged. It mounts the real component with `v-dialog` stubbed inline and the store's `markLost` spied. It checks that a reason is required, which reasons are offered, how the note and buyer message are trimmed and sent, and how a refusal is handled.

## Key elements
- `openDialog()` — test helper. It spies on `useDeliveryStore().markLost` (resolving with `aShipment()`). It mounts the dialog closed with `modelValue: false` and a fixture shipment, using the `vuetify` and `i18n` plugins and a `VDialog` stub of `<div><slot /></div>`. It then opens the dialog via `setProps({ modelValue: true })` and resolves to `{ wrapper, markLost }`.
- `beforeEach` — sets a fresh Pinia and loads the `en` locale.
- Tests:
  - **Reason required:** the submit button (`[data-test=report-lost-submit]`) is disabled, and submitting the form does not call `markLost`.
  - **Reasons offered:** the `VSelect` items are `['lost', 'damaged']`.
  - **Successful submit:** after choosing `damaged` and entering a note and a buyer message, `markLost` is called with `'s1', { reason: 'damaged', note: 'box crushed', message: 'Sending it again.' }`. Both texts are trimmed. The dialog emits `reported` once and `update:modelValue` with `false`.
  - **Empty texts and refusal:** with no note or message, `markLost` is called with only `{ reason: 'lost' }`. When it rejects with `DELIVERY_NOT_LOSABLE`, the error shows in `[data-test=report-lost-error]` and `reported` is not emitted.

## Relationships
- `src/modules/delivery/components/ReportLostDialog.vue` — the component under test.
- `src/modules/delivery/store.ts` — `useDeliveryStore().markLost` is spied and mocked.
- `src/modules/delivery/tests/delivery-fixtures.ts` — `aShipment()` supplies the shipment prop (its id is `s1` in the assertions) and the mocked resolved value.
- `tests/support/unit/wire-modules.ts` — `wireModulesIntoCore()` is called at module load.
- `tests/support/unit/mounted-vm.ts` — `emitOn` sets the `VSelect` value by emitting `update:modelValue`. `nextRenderTick` waits for re-render.

## Notes
- Tests are written as returned promise chains (`.then`) rather than `async/await`.
- The reason is chosen by emitting on the `VSelect` component, not by interacting with its DOM.
- The `v-dialog` stub renders its slot inline, so the dialog content is always in the wrapper's DOM.
