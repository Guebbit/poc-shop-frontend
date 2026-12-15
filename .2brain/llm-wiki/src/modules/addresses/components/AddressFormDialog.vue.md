---
source: src/modules/addresses/components/AddressFormDialog.vue
source_sha256: 075a66a53081e56ef073c77c4f83cdd6b95ec9daa4051d9cd41db7663ba44575
context_sha256: 38c155f33f4bcf0f23828d301edd6309345b632a49a9169387fd32c750e0cde8
generated_at: 2026-12-14T10:38:06.612413+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/components/AddressFormDialog.vue

## Purpose
The add/edit address dialog, extracted from `ProfileAddresses.vue` so the checkout-side `AddressPicker.vue` can offer the same "add an address" flow without duplicating the form, schema, or save logic. It owns form state, validation, and saving through the addresses store.

## Key elements
- **`name: 'AddressFormDialog'`**: set in a separate plain `<script>` block, because `<script setup>` cannot declare a component name.
- **`open` (`defineModel<boolean>`)**: dialog visibility, bound with `v-model`.
- **Props `editing?: Address`**: the entry to prefill. If absent, the dialog adds a new address. It is read only when the dialog opens.
- **Props `shipToCountries?: string[]`**: restricts the country list. If absent or empty, all `ISO_COUNTRY_CODES` are offered.
- **`countryOptions`**: computed list of `{ value, title }` pairs. Titles are localized with `countryLabel` and sorted by title in the active locale.
- **`offerSetAsDefault` / `setAsDefaultOnAdd`**: the "set as default" checkbox appears only when adding and the address book is non-empty.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): provides `form`, `formErrors`, `showFormErrors`, `handleSubmit`, `setForm` and `applyServerErrors`. It validates against `addressSchema` and revalidates when the locale changes. An invalid submit toasts `generic.fix-errors`.
- **`formFrom` / `emptyForm`**: build the form from an `Address` (null label/phone become `''`) or a blank form.
- **`watch(open)`**: each time the dialog opens, it resets the form from `editing`, unticks the default checkbox and clears the save error.
- **`handleSave`**: runs `toRequestBody` with `'UpdateAddressBody'` (diffed against `editing`) and calls `updateAddress(editing.id, body)`. Otherwise it uses `'CreateAddressBody'` and `addAddress(body)`. On success it toasts `addresses.saved` and closes the dialog.
- **`useBlockingError`**: holds `saveError`, shown through `InlineErrorAlert`.
- **Template**: a `DialogShell` containing a `v-card` form with fields for label, full name, street, zip, city, country (`v-autocomplete`) and phone. Per-field errors are shown via `fieldErrorProps`, but only once `showFormErrors` is true. Cancel and Save buttons sit at the bottom, and Save is loading/disabled while the store's `loading` is true.
- **`data-test` hooks**: `address-dialog`, `address-country`, `address-set-default`, `address-save-error`, `address-save`.

## Relationships
- **`src/modules/addresses/stores/addresses.ts`**: supplies `addAddress`, `updateAddress`, and the reactive `addresses` and `loading`. Callers react through the store's list, so the dialog emits no `saved` event.
- **`src/modules/addresses/schemas.ts`**: `addressSchema` validates the form.
- **`src/modules/addresses/components/ProfileAddresses.vue`**: opens the dialog for add or edit and never passes `shipToCountries`, so it gets the full country list.
- **`src/modules/addresses/components/AddressPicker.vue`**: opens it from checkout and passes the deployment's ship-to list as `shipToCountries`.
- **`src/modules/addresses/tests/address-form-dialog.spec.ts`**: tests this component.
- **`src/modules/addresses/index.ts`**: sits in the same module. The file itself does not show how it is exported.
- **`src/infrastructure/utils/logger.ts`** and **`src/modules/account/views/TwoFactorChallenge.vue`**: related in the dependency graph, but this file has no visible interaction with either.

## Notes
- **`default: true` is sent only when ticked.** The backend ignores `false`. An entry is demoted by making a different entry the default, so the checkbox is hidden while editing.
- **Cleared label/phone are encoded differently on add and update.** `toRequestBody` omits them on add. On update (a PATCH merge) an omitted field means "leave it alone", so a cleared field is sent as an explicit `null`.
- **Server errors are routed by field.** `applyServerErrors` puts a refusal that names a field on that field. Anything else goes to `reportSaveError`, and the dialog stays open for another attempt.
- **The form is reset only when `open` turns true.** Changing `editing` while the dialog is open does not update the form.
- **Restricting the country list applies to delivery, not the address book.** `shipToCountries` is for checkout only. The comment cites the Geo-blocking Regulation, which allows restricting delivery but not the address book.
- **No `formElement` is passed to the validation composable.** The dialog already traps focus.
