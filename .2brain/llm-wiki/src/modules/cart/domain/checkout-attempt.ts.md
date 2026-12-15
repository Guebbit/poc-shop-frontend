---
source: src/modules/cart/domain/checkout-attempt.ts
source_sha256: 21abc509cbb71b7c4e9ad365f9659657f248f695d9db66af3345b1b3201081f2
context_sha256: f227131eb3cfe6f7b72e5ae53a8ee2f4b0cf5b0c4a85dd15833e67a09478e29a
generated_at: 2026-12-14T10:50:22.560591+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/checkout-attempt.ts

## Purpose
Defines what makes two checkout attempts "the same call". The server binds an `Idempotency-Key` to the request body and replays the recorded answer on a repeat, so a key may be reused only for the same order. This file builds a fingerprint string of that order from the request body, the cart's lines, and the selected shipping method. It is pure, with no storage and no store access. The module header points to `docs/modules/cart-checkout.md`.

## Key elements
- `checkoutFingerprint(body, cart)`: returns a `JSON.stringify` of:
  - `body`: the `CheckoutRequest`, or `null` if undefined.
  - `lines`: `[productId, quantity]` pairs for each cart item, or an empty list when there is no cart.
  - `shipping`: `cart?.shipping.selected`.

  Equal strings mean the same attempt.

## Relationships
- Imports the `CartResponse` and `CheckoutRequest` types from `@types`.
- Neighbors `src/modules/cart/checkout-attempt-storage.ts`, `src/modules/cart/domain/index.ts` and `src/modules/cart/tests/expected-total.spec.ts` are related in the dependency graph. This file's content does not show how they interact with it.

## Notes
- Cart changes from outside the checkout page (wishlist, stock poll, merge, reorder) alter the fingerprint automatically, so writers don't need to signal them.
- Only `productId` and `quantity` are taken from each line, and only `shipping.selected` from shipping. Other cart fields do not affect the fingerprint.
- Because the result is a `JSON.stringify` of the cart's line order, the line order and the key order are part of the string.
