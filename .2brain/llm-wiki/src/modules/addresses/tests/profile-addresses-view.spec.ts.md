---
source: src/modules/addresses/tests/profile-addresses-view.spec.ts
source_sha256: 3b2acac923bfe8344efacd6c6450296c9a07c0e52aa8a2765a1b37aad862651d
context_sha256: 10e86ad974fd2c41db2eeadb81c9302353221aef9a6c7269783597b5a9d2c94b
generated_at: 2026-12-14T10:41:28.919688+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/profile-addresses-view.spec.ts

## Purpose
Vitest component test for the save logic in `ProfileAddresses.vue`. It covers only what the store test (`addresses.spec.ts`) does not: the create/update payload the component builds from the dialog fields. The main point is that emptying label or phone on an edit sends `null`. An empty string would be a 422, and an omitted key would be a no-op PATCH that leaves the old value in place. It also checks how the address card displays the country.

## Key elements
- `OFFICE`: fixture address (`id: 'a1'`, label `office`, Shelbyville, zip `22222`, country `US`, phone `555-1234`) used to seed the store and open the edit cases.
- `V_COUNTRY_SELECT_STUB`: replaces `VAutocomplete` with a plain `<input>` bound via `modelValue` / `update:modelValue`. It keeps the country field at the same positional `input` index it had when it was a `v-text-field`.
- `mountPanel()`: sets `store.addresses = [OFFICE]` and spies on `fetchAddresses`, `updateAddress` and `addAddress` (all mocked to resolve `[OFFICE]`). It mounts `ProfileAddresses` with the Vuetify and i18n plugins, stubs `VDialog` as a plain slot wrapper, and returns `{ wrapper, updateAddress, addAddress }`.
- `dialogInputs(wrapper)`: returns the `input` elements inside `[data-test=address-dialog]`. The order is label, fullName, street, zip, city, country, phone.
- `beforeEach`: sets a fresh Pinia and awaits `loadLocale('en')`.
- Tests:
  - **Edit:** clears label (`inputs[0]`) and phone (`inputs[6]`), then submits. It expects `updateAddress` to be called once with id `a1` and a body that equals `{ label: null, phone: null }` after `contractRequest(schemas.UpdateAddressBody, body)`.
  - **Create:** fills fullName, street, zip, city and country, then submits. It expects `addAddress` to be called once with a body, validated against `schemas.CreateAddressBody`, that has no `label` or `phone` property.
  - **Card:** the rendered text contains `22222 Shelbyville — United States` and not `— US`.

## Relationships
- `src/modules/addresses/components/ProfileAddresses.vue`: the component under test. The tests find it through `data-test` hooks (`address-edit`, `address-add`, `address-dialog`) and submit its `form`.
- `src/modules/addresses/stores/addresses.ts`: `useAddressesStore` provides the state, and its actions are spied on so the tests assert on call arguments instead of hitting the real transport.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before any mounting.
- `tests/support/unit/orval-fixture-schema.ts`: `contractRequest` checks the captured payloads against the generated API schemas (`UpdateAddressBody`, `CreateAddressBody` from `@api/schemas`) and returns the parsed body that is asserted on.

## Notes
- Input access is positional, so changing the dialog's field order breaks the tests. The same order is used by the e2e spec `src/modules/account/tests/e2e/profile.cy.ts`.
- Only `phone` has a `data-test` of its own. `VDialog` is stubbed so the dialog content renders inline.
- The tests return promise chains (`trigger` / `flushPromises`) instead of using `async`/`await`.
