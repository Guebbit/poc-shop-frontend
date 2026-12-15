---
source: src/modules/addresses/components/AddressPicker.vue
generated_at: 2026-12-14T10:38:25.577098+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/components/AddressPicker.vue

## Purpose
Checkout's address chooser: a radio group of the visitor's saved addresses, bound via `defineModel`. Checkout mounts two instances, one for shipping and one for billing (`purpose` prop). It also embeds the profile page's add-address dialog, so a new address can be added at checkout even when the book is empty. The newly saved entry becomes this picker's choice only.

## Key elements
- **Named `<script>` block**: sets `name: 'AddressPicker'` for devtools and `<KeepAlive>`, since `<script setup>` cannot declare a name.
- **`addressId` (`defineModel<string | undefined>()`)**: the selected entry id. On a picker with `sameAsShipping`, `undefined` is itself a choice ("same as the shipping address").
- **Props**:
  - `purpose` (`'shipping' | 'billing'`, default `'shipping'`): sets the title, copy and `data-test` prefix.
  - `sameAsShipping`: adds a "same as shipping" option as the first radio and the default.
  - `shipToCountries`: forwarded as-is to `AddressFormDialog`.
- **`SAME_AS_SHIPPING`** (`'same-as-shipping'`): sentinel radio value, never sent to the API.
- **`choice`**: computed get/set for the radio group. It maps `undefined` to the sentinel when `sameAsShipping` is on, and maps the sentinel back to `undefined` on write.
- **`prefix` / `copy`**: computed `data-test` prefix (`address-picker` or `billing-address-picker`) and i18n title/empty/add strings. Keys are spelled out literally, not built from the prefix.
- **`dialogOpen` / `addingHere`**: dialog state, and a non-reactive flag marking that a save comes from this picker's own dialog.
- **`onMounted`**: fetches addresses if the store list is empty. Failures go to `useAmbientError` (a toast).
- **Address watcher** (`immediate`):
  - An entry newly added from this picker's dialog, into a non-empty book, is selected.
  - A book that loads empty clears the choice.
  - Otherwise, with no valid choice, it falls back to the `default` address, or the first one. That fallback is skipped if "same as shipping" is on offer and the model is `undefined`.
  - A still-valid manual choice is never overridden.
- **`sameAsShipping` watcher**: when the option appears, it sets the model to `undefined`. When it disappears with the model `undefined` and addresses present, it picks the default or first address.

## Relationships
- **`src/modules/addresses/stores/addresses.ts`**: uses `useAddressesStore()`, reading `addresses` via `storeToRefs` and calling `fetchAddresses()`. The store is shared with the profile page, so additions appear in both places.
- **`src/modules/addresses/components/AddressFormDialog.vue`**: rendered with `v-model="dialogOpen"` and `:ship-to-countries`. It is the same dialog the profile page uses.
- **`src/modules/addresses/index.ts`** and **`src/modules/addresses/tests/address-picker.spec.ts`**: listed as graph neighbors, but their interactions are not visible in this file.

## Notes
- **Two-picker isolation**: `addingHere` is turned on when the dialog opens. It is reset in `nextTick` after the dialog closes, so the address watcher sees the save first. Without it, billing's new entry could become the shipping choice.
- **Mount-time empty list**: the address watcher skips clearing the choice on its first, mount-time call (`previous === undefined`). An empty list there only means the fetch hasn't answered yet.
- **Test ids**: the "same as shipping" radio uses `<prefix>-same`, each address radio uses `<prefix>-<id>`, the empty message uses `<prefix>-empty` and the add button uses `<prefix>-add`.
- **Copy key**: the "same" label always uses `billing-address-picker.same`.
- **Empty state**: the radio group renders only if there are addresses or `sameAsShipping`. Otherwise an empty message shows. The add button is always shown.
- **Ambient errors**: the mount-time fetch error handler comes from `useAmbientError` in `@/infrastructure/utils/use-ambient-error.ts`, which is not a graph neighbor.
- **Doc-comment references**: comments say the component mirrors the shape of `ShippingSelector.vue` and that `SignedInCart.vue` forwards `shipToCountries`. These are not graph neighbors.
