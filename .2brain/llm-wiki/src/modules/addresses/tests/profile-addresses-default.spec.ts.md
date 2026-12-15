---
source: src/modules/addresses/tests/profile-addresses-default.spec.ts
source_sha256: a1c416f6a244c17965ab84c969dbe34bbc236c6b7c77ff460f7df851d894d4c3
context_sha256: 5e20f1d08fdc6c2b07ddaa89a547089aa4b9101a67c21d4d3c780e38e6133979
generated_at: 2026-12-14T10:41:13.651644+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/profile-addresses-default.spec.ts

## Purpose
Unit tests for the "set as default" checkbox in the add-address dialog of `ProfileAddresses.vue`. They check three UI decisions. The checkbox is hidden on an empty book, because the first address is already the default server-side. It is hidden while editing an existing entry. When it is shown and checked, the request adds only `default: true`, and an unchecked box never sends a `default` key. Store-level PATCH/POST plumbing is covered elsewhere, in `addresses.spec.ts`.

## Key elements
- `HOME`: a saved address fixture (`id: 'a1'`, `default: true`) used to make the book non-empty.
- `responses`: a per-test map of canned responses keyed by `"METHOD /url"`. `beforeEach` resets it to an empty `GET /account/addresses` list.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator`. It looks up `responses[key]` and returns it through `parseOrvalFixture`.
- `lastAddCall()`: returns the most recent `POST /account/addresses` call recorded on the mocked `orvalMutator`, so tests can inspect its raw body.
- `V_COUNTRY_SELECT_STUB`: stubs `v-autocomplete` as a plain `<input>`, so the country field can be filled by its `autocomplete` attribute like the other fields.
- `mountAddresses()`: mounts `ProfileAddresses` with the Vuetify and i18n plugins. `VDialog` is stubbed to always render its slot, and `VAutocomplete` uses the stub above.
- `fillRequired(wrapper)`: fills the name, street, city, postal code and country inputs inside `[data-test=address-dialog] form`.
- Test groups:
  - **An empty address book:** the checkbox (`[data-test=address-set-default]`) does not exist after clicking Add.
  - **A book with an address:**
    - The checkbox exists on Add but not after clicking Edit.
    - Checking it sends `default: true`.
    - Leaving it unchecked leaves `default` off the request body entirely.

## Relationships
- `src/modules/addresses/components/ProfileAddresses.vue`: the component under test. The tests depend on its `data-test` hooks (`address-add`, `address-edit`, `address-dialog`, `address-set-default`) and on its `v-if` for the checkbox, which depends on `editingId`.
- `src/infrastructure/http/index.ts`: its `orvalMutator` export is mocked, so no real HTTP happens. The tests assert on the recorded calls.
- `tests/support/unit/orval-fixture-schema.ts`: supplies `parseOrvalFixture`, which validates the canned responses, and `contractRequest`, which validates the captured request body before the assertion.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load to wire the modules into the core before mounting.

## Notes
- The `v-dialog` stub renders unconditionally. The Edit test therefore clicks Edit without closing the Add dialog, and the checkbox's visibility depends only on `editingId`.
- The "default: true" test title also mentions the unchecked case, but it only asserts the checked case. The unchecked case is asserted in the next test, with `not.toHaveProperty('default')`. The reason given is that the backend ignores `false`.
- The tests chain promises (`.then`) instead of using `async`/`await`.
- The checked-case request is validated against `schemas.CreateAddressBody`, imported from `@api/schemas`.
