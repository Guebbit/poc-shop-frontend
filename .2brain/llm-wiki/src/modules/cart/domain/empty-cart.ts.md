---
source: src/modules/cart/domain/empty-cart.ts
source_sha256: 7cf3c84a89cde8ec7d5919c66b0b423f6a01074765c2f7a86ff8d807e029617d
context_sha256: 614931315751dc1ee01c3afa7ea5bc674fe521f194447ed6dad2c8064a79d716
generated_at: 2026-12-14T10:50:46.174352+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/empty-cart.ts

## Purpose
Defines the known-empty cart shape that a successful checkout leaves behind. The server always empties the cart on success, so the local copy is set to this shape rather than guessed or re-fetched.

## Key elements
- `emptyCart(currency, zero): CartResponse` is the only export. It builds a fresh `CartResponse` with:
  - `items: []`
  - a `summary` with `itemsCount` and `totalQuantity` of `0`
  - `itemsTotal`, `shippingCost` and `totalPrice` all set to `zero`
  - `summary.currency` set to `currency`
  - `shipping: { required: false, options: [] }`
  - `checkoutable: false`
- `currency` is an ISO-4217 code. It is passed in rather than hardcoded because the shop's currency doesn't change when the basket empties.
- `zero` is a pre-formatted zero string written at the currency's decimal places, such as `"0.00"` for EUR or `"0"` for JPY. This matches what the API would return.

## Relationships
- `src/modules/cart/domain/index.ts` is a neighbor in the domain module. The file shows no details of how it uses this export.
- `src/modules/cart/store.ts` is a neighbor in the cart module. It is not imported by this file, and the file shows no details of how the store uses it.
- `src/modules/cart/tests/empty-cart.spec.ts` is the spec that covers this function.
- The file imports only the `CartResponse` type from `@types`.

## Notes
- The function is pure. It has no side effects and returns a new object on each call.
- The caller must supply a correctly formatted `zero` string. The function does not derive it from `currency`.
