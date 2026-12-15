---
source: src/modules/addresses/stores/addresses.ts
source_sha256: ac0cb05304e8f6bd5a18e78915d7192f80b1a3be27144e3ad5e7afc7be031ff3
context_sha256: 90299ea1892f49eb929774ab789c6426ff719f9abe4fca6beb3904cb87a3387a
generated_at: 2026-12-14T10:39:29.549317+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/stores/addresses.ts

## Purpose
Pinia store (Composition API) holding the visitor's address book. It wraps the toolkit's `useStructureRestApi` and, after every write, re-fetches the whole book instead of patching a single entry. The "exactly one default" invariant belongs to the list, and a write can change a row other than the one the API returns.

## Key elements
- **`useAddressesStore`**: the exported store, with the id `'addresses'`.
- **`addresses`**: a `ref<Address[]>` holding the whole book.
- **`loading`**: the loading flag from `useStructureRestApi`.
- **`fetchAddresses()`**: loads the book through `fetchAny`.
- **`addAddress(address)`**: POSTs through `sendKeyed` with an `Idempotency-Key` derived from `JSON.stringify(address)`, then reloads. `default: true` demotes the previous default.
- **`updateAddress(addressId, changes)`**: PATCHes one entry, then reloads. It does not change the default.
- **`setDefaultAddress(addressId)`**: PUTs `/account/addresses/{addressId}/default`, then reloads.
- **`removeAddress(addressId)`**: DELETEs one entry, then reloads. The server promotes the oldest survivor if the default was removed.
- **`readBook()`** (internal): the single path for every `GET`. It takes a ticket and writes `addresses` only if that ticket is still current.

## Relationships
- **API and types:** calls `listAddresses`, `createAddress`, `updateAddress`, `setDefaultAddress` and `deleteAddress` from `@api`. Uses the `Address`, `CreateAddressRequest` and `UpdateAddressRequest` types from `@types`.
- **Infrastructure:** the store also imports shared helpers (idempotency keys, request tickets, viewer-change reset, `queryClient`) from `@/infrastructure`. These are not graph neighbors of this file.
- **Consumers:** the doc comment scopes the store to `ProfileAddresses.vue`. `AddressFormDialog.vue` and `AddressPicker.vue` are also graph neighbors of this file, and `index.ts` is the module entry. The file's own content does not show how any of them use the store.
- **Tests:** `addresses.spec.ts`, `address-picker.spec.ts`, `confirm-once.spec.ts` and `profile-addresses-view.spec.ts` are related specs.

## Notes
- **Stale reads:** `readBook` takes a ticket, so a slow older read never overwrites a newer one. A viewer change calls `tickets.reset()`, which invalidates reads still in flight for the previous person.
- **Loading flag:** writes call `readBook()` inside their own `fetchAny`, so `loading` stays up for the whole write-then-read without flickering.
- **Idempotency:** keys are minted per entry's fields. A retry after a lost response reuses the same key, so it does not create a duplicate that uses up a slot of the cap. Any answer mints a fresh key.
- **Viewer change:** the book is emptied, so the next person's address picker reads again.
- **No client-side guessing:** the client never works out which entry becomes the default after a delete or demotion. It re-reads the book.
