---
source: src/modules/addresses/tests/address-form-dialog.spec.ts
source_sha256: 4374fcb9bda90ef6d9e731b1ef62b1c1f0be8be79b30cb107496552133002e56
context_sha256: 19f2e3c198229e844ef03b64e28eae98e3c0f38e4abe62f7aa7de7e564215e83
generated_at: 2026-12-14T10:39:40.480119+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/address-form-dialog.spec.ts

## Purpose
Vitest suite for the country select in `AddressFormDialog.vue`. It covers only what the `ProfileAddresses.vue` and `AddressPicker.vue` suites don't: which options the `v-autocomplete` actually receives, whether unrestricted or narrowed to a ship-to list.

## Key elements
- `mountDialog(props)`: mounts `AddressFormDialog` with `modelValue: true`, the real Vuetify and i18n plugins, and `VDialog` stubbed as `<div><slot /></div>` so its content always renders.
- `countryOptions(wrapper)`: finds the `VAutocomplete` component and returns its `items` prop as `CountryOption[]` (`{ value, title }`).
- `CountryOption`: local interface for one option as `VAutocomplete` receives it.
- `beforeEach`: sets a fresh active Pinia and awaits `loadLocale('en')`.
- Tests in `AddressFormDialog — country select`:
  - With no `shipToCountries` (the address-book case), the options number `ISO_COUNTRY_CODES.length` and include `IT`, `US` and `GB`.
  - With `shipToCountries: ['IT', 'FR']` (checkout), the sorted option values are exactly `['FR', 'IT']`.
  - Option titles are localized with `Intl.DisplayNames(['en'], { type: 'region' })`. `IT` is checked.

## Relationships
- `src/modules/addresses/components/AddressFormDialog.vue`: the component under test. It is mounted and its `shipToCountries` and `modelValue` props are exercised.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore()`, called once at module load, before any test runs.

## Notes
- Tests read the `items` prop of the real `VAutocomplete` instance instead of opening its overlay. The header says this is the same idiom documented in `stock-movement-form.spec.ts`.
- The `VDialog` stub follows the one in `profile-addresses-default.spec.ts`.
- The localization test depends on the `en` locale loaded in `beforeEach` and on the runtime's `Intl.DisplayNames`.
