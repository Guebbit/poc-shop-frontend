---
source: src/modules/addresses/components/AddressPicker.vue
source_sha256: 68850380a06081bd759b1f1b11a7305c79933cb7bb66fd447e428f567aaf3859
context_sha256: 2b197fca310924e9197db09e0488b91a3312565b154018689cd06a4fa8a58814
generated_at: 2026-12-19T11:18:08.347059+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/components/AddressPicker.vue

## Purpose
Checkout's address chooser: a radio group of the visitor's saved addresses, bound to a `defineModel` value (the selected entry id). Checkout mounts two instances, one for shipping and one for billing, distinguished by the `purpose` prop. It also embeds the profile page's add-address dialog, so a new address can be added even when the book is empty.

## Key elements
- **`addressId` (`defineModel<string | undefined>`)**: the chosen address id. On a picker with `sameAsShipping`, `undefined` is a real choice meaning "same as the shipping address".
- **Props**:
  - `purpose` (`'shipping' | 'billing'`, default `'shipping'`): selects the title, copy keys and `data-test` prefix.
  - `sameAsShipping`: adds a "same as shipping" option as the first radio and makes it the default.
  - `shipToCountries`: forwarded unchanged to `AddressFormDialog`.
- **`SAME_AS_SHIPPING`** (`'same-as-shipping'`): the radio value for the same-as-shipping option. It is never sent to the API.
- **`choice`**: a writable computed for the radio group. It maps `undefined` to `SAME_AS_SHIPPING` and back.
- **`prefix` / `copy`**: computeds for the `data-test` prefix (`address-picker` or `billing-address-picker`) and the i18n title, empty and add strings. The keys are spelled out one by one so they stay searchable.
- **`addingHere` flag and `dialogOpen` watcher**: record that a save happening now came from this picker's dialog.
- **Address watcher** (`immediate`):
  - Selects an entry newly added through this picker's dialog, but only if the book already had entries.
  - Clears the choice when the book loads empty.
  - Otherwise falls back to the `default` address, or the first one, when nothing valid is selected. It does not do this when same-as-shipping is on offer and the model is `undefined`. It never overrides a valid manual choice.
- **`sameAsShipping` watcher**: sets the model to `undefined` when the option appears. When it disappears, it falls back to the default or first address.
- **`onMounted`**: fetches addresses if the store list is empty. Errors are toasted via `useAmbientError`.

## Relationships
- **`src/modules/addresses/stores/addresses.ts`**: uses `useAddressesStore` for the `addresses` list (via `storeToRefs`) and `fetchAddresses()`. The store is shared with the profile page, so additions show up in both places.
- **`src/modules/addresses/components/AddressFormDialog.vue`**: rendered with `v-model="dialogOpen"` and `:ship-to-countries`. The "add" button opens it.
- **`src/modules/addresses/tests/address-picker.spec.ts`**: the spec for this component.
- **`src/modules/addresses/index.ts`**: the module's index, listed as a graph neighbor. The file itself shows no direct interaction with it.

## Notes
- There are two script blocks. The plain one only sets the component `name` (`AddressPicker`), which `<script setup>` cannot do.
- With two pickers sharing one address book, `addingHere` stops an address added from the billing picker from becoming the shipping choice, and the reverse. The flag is reset in `nextTick` after the dialog closes, so the address watcher can still read it for the save that closed the dialog.
- The first, immediate run of the address watcher with an empty list is ignored, because `previous` is `undefined` and the mount-time read may not have answered yet. Only a later empty list clears the model.
- The radio group renders when there are addresses or `sameAsShipping` is set. Otherwise an empty-state paragraph is shown.
- The "same as shipping" label always uses the `billing-address-picker.same` key, whatever the `purpose`.
- Each address radio shows `label || fullName — street, city`.
- The code comments say `shipToCountries` is read off `ShippingSelector` and forwarded by `SignedInCart.vue`, and that the component mirrors `ShippingSelector.vue`'s shape. Errors from the mount-time fetch go through `useAmbientError`.
