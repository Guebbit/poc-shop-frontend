---
source: src/modules/addresses/components/ProfileAddresses.vue
source_sha256: 0b707faef028896985c9b05953ffac7cdbea0561f596c88e6515b03574959f04
context_sha256: 65c54e8783cb1a07898c2bfe83eda496fe1942f94ff2ec7043e539c284231596
generated_at: 2026-12-14T10:38:44.324957+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/components/ProfileAddresses.vue

## Purpose
The address-book panel on the profile page. It lists the visitor's saved addresses and lets them add, edit, promote to default, and remove entries. Every write goes through the addresses store's actions, and the panel re-renders from the list the store holds afterward.

## Key elements
- **Named script block** – a plain `<script>` exporting `{ name: 'ProfileAddresses' }`. `<script setup>` cannot declare a component name, so this block supplies it for devtools and `<KeepAlive>`.
- **Store bindings** – `fetchAddresses`, `setDefaultAddress` and `removeAddress` come from `useAddressesStore()`. `addresses` is taken through `storeToRefs`.
- **`dialogOpen` / `editing`** – state for the add/edit dialog. `editing` is `undefined` when adding.
- **`openAdd()` / `openEdit(address)`** – clear or set `editing`, then open the dialog.
- **`rowActionError`, `reportRowActionError`, `clearRowActionError`** – one `useBlockingError()` instance shared by "make default" and "remove". It is rendered by an `InlineErrorAlert` above the list.
- **`handleMakeDefault(address)`** – clears the error, calls `setDefaultAddress(address.id)`, and reports any failure to the row-action alert.
- **`handleRemove`** – wrapped in `singleFlight`. It opens a confirm dialog through `useDialogStore().confirm` (error color, message `addresses.confirm-remove`). If the visitor accepts, it calls `removeAddress`, toasts `addresses.removed` on success, and reports a failure to the row-action alert. If they decline, nothing happens.
- **`onMounted(fetchAddresses)`** – loads the list on mount.
- **Template** – a `v-card` (`data-test="profile-addresses"`) with a header and an "Add" button. It shows an empty-state message or a grid of address cards. Each card shows label (or full name), a default chip, name, street, zip/city, country (via `formatCountry`) and optional phone. Each card has Make default (hidden on the current default), Edit and Remove buttons. Edit and Remove have per-entry `aria-label`s. The component ends with an `AddressFormDialog` bound through `v-model="dialogOpen"` and `:editing="editing"`.

## Relationships
- **`src/modules/addresses/stores/addresses.ts`** – source of the `addresses` list and the fetch, set-default and remove actions.
- **`src/modules/addresses/components/AddressFormDialog.vue`** – the add/edit form. It is bound through `v-model` and the `editing` prop, so creating and updating live in the dialog and not here.
- **`src/modules/addresses/tests/confirm-once.spec.ts`, `profile-addresses-default.spec.ts`, `profile-addresses-view.spec.ts`** – tests for this component. The `data-test` attributes (such as `address-add`, `address-item`, `address-default`, `address-make-default`, `address-remove`, `address-row-action-error` and `addresses-empty`) are the hooks they would target.
- **Other imports** – `InlineErrorAlert`, `useBlockingError`, `singleFlight`, `useDialogStore`, `formatCountry`, `useNotificationsStore` (from `@guebbit/vue-toolkit`), `vue-i18n` and `lucide-vue-next` icons.
- **`src/modules/addresses/index.ts`** and **`src/infrastructure/utils/logger.ts`** – listed as graph neighbors, but this file does not use the logger directly and nothing in it shows how `index.ts` relates to it.

## Notes
- Promote-default and remove have no dedicated control, so they share a single `rowActionError` alert above the list. The file's comments say this follows the same split as the products module's list component.
- The state shown after any write is whatever list the store holds. The file's comments explain that the one-default rule is a property of the whole list, not of the entry that changed.
- The file's comments say the add/edit dialog is shared with another address-picker component, so there is one form and one save path.
- Entry names fall back from `label` to `fullName` throughout (display, confirm message, aria-labels).
- `handleMakeDefault` is not wrapped in `singleFlight`; only `handleRemove` is.
