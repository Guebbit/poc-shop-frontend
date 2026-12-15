---
source: src/modules/cart/components/CartStorageRows.vue
source_sha256: a0d59f33ecd9fb1fa6582e691ee2cf9e3d66cf300d123099a1b165bcd2ba676d
context_sha256: d1e06c20afde1d280298dc5b0c64dfc2a8d53023e53f77c4103a02393353a57d
generated_at: 2026-12-14T10:47:51.565921+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/components/CartStorageRows.vue

## Purpose
Renders the cookies-and-storage rows owned by the `cart` module: the guest cart, its merge marker, and the checkout draft and attempt. It is contributed to the `privacy-storage` slot as a single `<tbody>`, so a build without the `cart` module lists none of these rows.

## Key elements
- `items`: `BROWSER_STORAGE_ITEMS` filtered to entries where `item.owner === 'cart'`. These are the rows the module declares in its own `browser-storage.yaml`.
- `t` (from `useI18n`): translates the checkout draft's suffix text.
- Template: a `<tbody>` with one `BrowserStorageRow` per item, keyed by `item.id`.
- Checkout draft suffix: for the item with `id === 'checkoutDraft'`, a `<span>` is passed into the row's slot containing `t('browser-storage.checkout-draft-suffix')`.

## Relationships
- `src/modules/cart/index.ts` is the cart module's entry. The file's doc comment says this component is contributed to the `privacy-storage` slot, but the registration itself is not visible in this file.
- `src/modules/cart/tests/cart-storage-rows.spec.ts` is the spec associated with this component.

## Notes
- The draft's storage key is a prefix, and the signed-in user's id follows it. That is why the draft row gets the extra suffix text.
- Which rows appear depends entirely on the `owner` field of the storage items, not on a list kept in this component.
