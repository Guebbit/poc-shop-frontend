---
source: src/modules/cart/domain/guest-cart.ts
source_sha256: 273697a526dfe777c75da30630042223d69bbc1782f45663bdda0932ab44bec2
context_sha256: d75f6a5b11ae0bcdd727e16c7e35a7fd7b008b64f8a175366ffb7e836d91219c
generated_at: 2026-12-14T10:51:06.300753+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/guest-cart.ts

## Purpose
Pure domain rules for a signed-out visitor's cart: a plain list of `{ productId, quantity }` lines kept in the browser. It has no storage and no store dependency. Its limits mirror what `POST /cart/merge` accepts, so a guest cart can always be sent in one call. Adding to an existing line grows it by the quantity added, the same rule as `POST /cart/items` on the server.

## Key elements
- `GuestCartLine`: the line type, `{ productId: string; quantity: number }`.
- `MAX_GUEST_LINE_QUANTITY` (999) and `MAX_GUEST_LINES` (100): caps on units per line and distinct products per cart.
- `addGuestLine(lines, productId, quantity)`: grows an existing line, capped at 999, or appends a new one.
  - It returns `undefined` when a new product would exceed 100 lines.
  - A non-integer or sub-1 quantity returns an unchanged copy.
- `setGuestLineQuantity(lines, productId, quantity)`: sets an exact quantity, truncated and clamped to 1..999. `NaN` and unknown products leave the cart unchanged.
- `removeGuestLines(lines, productIds)`: drops the lines for the given products.
- `subtractGuestLines(lines, sent)`: subtracts the quantities a merge call sent and drops lines that reach zero. What remains is whatever was added or changed during the in-flight call, or swapped in by another tab.
- `guestCartQuantity(lines)`: total units, used for the app bar badge.
- `parseGuestCart(stored)`: validates untrusted stored data. It drops invalid lines, folds duplicate products into one line, and enforces the caps. It returns `[]` for non-arrays.
- `GUEST_CART_MAX_AGE_MS`: 30 days.
- `parseStoredGuestCart(stored, now)`: reads the `{ savedAt, lines }` envelope. It returns `[]` if the envelope is malformed (including a bare list) or older than the max age, and otherwise delegates to `parseGuestCart`.
- `MergeAttempt` and `parseMergeAttempt(stored)`: type and reader for `{ key, body }`, the `Idempotency-Key` and the serialised request body it is bound to.

## Relationships
- Imported by the guest cart storage (`src/modules/cart/guest-cart-storage.ts`), the store (`src/modules/cart/store.ts`), the `src/modules/cart/composables/use-guest-cart.ts` composable and `src/modules/cart/components/GuestCart.vue`. The parse functions exist for the storage layer, and the add, set, remove, subtract and quantity functions serve cart state and UI. The neighbor list does not show which file calls which.
- Re-exported through `src/modules/cart/domain/index.ts`.
- Covered by `src/modules/cart/tests/guest-cart.spec.ts`, `src/modules/cart/tests/guest-cart.property.spec.ts` and `src/modules/cart/tests/guest-cart-input-validation.spec.ts`.

## Notes
- The caps are literals, not imports of the generated API constants. `@api/schemas` loads lazily, while this file is in the entry chunk (see `tests/cross-cutting/entry-chunk-budget.spec.ts`). `guest-cart.spec.ts` pins `MAX_GUEST_LINE_QUANTITY` to the generated value.
- Validation is hand-written rather than schema-based, to keep a schema library out of the app shell. Product ids must match `/^[\w-]{1,64}$/`.
- The add and set functions return new arrays and never mutate their input.
- `addGuestLine` handles out-of-range input in two ways: a bad quantity returns an unchanged copy, and a full cart returns `undefined`. `parseGuestCart` falls back to the previous lines when `addGuestLine` returns `undefined`.
