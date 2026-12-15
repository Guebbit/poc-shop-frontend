---
source: src/modules/addresses/tests/confirm-once.spec.ts
source_sha256: cc9c2ba13271cb7ac08c6cbfc00cc91707636df162a2679da969afbdee49900c
context_sha256: 16e75dd6dbe988b47be46ec3904588d8368c6a562e6324bd21c123b2249b5a01
generated_at: 2026-12-14T10:40:24.949463+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/confirm-once.spec.ts

## Purpose
A Vitest unit spec guaranteeing that the address-book panel asks for confirmation before removing an address, and that a double press made before the first answer settles neither asks twice nor writes twice. It presses the remove button twice in the same tick, answers "yes", and counts the calls.

## Key elements
- `OFFICE`: fixture address entry (`id: 'a1'`, label `office`, Shelbyville, US, not default) used as the entry to remove.
- `beforeEach`: sets a fresh active Pinia and loads the `en` locale via `loadLocale('en')`.
- Test `removes an address once`:
  - Seeds `store.addresses = [OFFICE]`.
  - Mocks `fetchAddresses` to resolve `[OFFICE]`.
  - Mocks `removeAddress` to resolve `[]`.
  - Mounts `ProfileAddresses` with the `vuetify` and `i18n` plugins.
  - Mocks `useDialogStore().confirm` to always resolve `true`.
  - Fires two `click`s on `[data-test=address-remove]` via `Promise.all`, then calls `flushPromises()`.
  - Asserts `confirm` and `removeAddress` were each called exactly once.

## Relationships
- `src/modules/addresses/components/ProfileAddresses.vue`: the component under test; the spec relies on its `data-test="address-remove"` button and its confirm-then-remove flow.
- `src/modules/addresses/stores/addresses.ts`: provides `useAddressesStore`. The spec sets `addresses` directly and spies on `fetchAddresses` and `removeAddress`, so no real writes happen.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the tests run, to set up module wiring for the unit environment.

## Notes
- The test depends on both clicks landing before the mocked `confirm` promise settles. That is what makes it a real double-press check rather than two sequential presses.
- The `confirm` spy is installed after mounting, so it must be picked up when the component calls the dialog store at click time.
- The store actions are mocked, so the test checks call counts only, not the resulting store state.
- The spec also imports `useDialogStore`, `i18n`/`loadLocale` and `vuetify` from the `@/` alias, which are outside the neighbors above.
