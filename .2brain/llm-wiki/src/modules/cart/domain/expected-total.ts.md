---
source: src/modules/cart/domain/expected-total.ts
source_sha256: a8bee41ff16b869736f99fad443f6617986f507c1935af1ed66c7d8327f08e62
context_sha256: fbdd7846685adf261de7da5136d72dd722d9c56c615228a739a6b853563c050f
generated_at: 2026-12-14T10:50:49.995979+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/expected-total.ts

## Purpose
Defines the type for the total a buyer sees just before "Place order", in the shape `POST /cart/checkout` expects. The client echoes the cart summary's `totalPrice` and `currency`. The server compares them by minor units with what it would charge, and refuses with 409 `CART_TOTAL_CHANGED` if they differ. Details are in `docs/modules/cart.md`.

## Key elements
- `ExpectedTotal` (type export): an alias for `CheckoutRequest['expectedTotal']` from `@types`. It is a money amount, a decimal string at the currency's places, paired with its ISO-4217 currency, as carried on the wire.

## Relationships
- Imports `CheckoutRequest` from `@types` and derives its type from it. The file has no runtime code.
- The neighbors `use-checkout-refusals.ts`, `checkout-errors.ts` and `index.ts` are linked in the dependency graph. The file content shows no direct interaction with them. `index.ts` is presumably where the domain module's exports are gathered, but that is not visible here.

## Notes
- The type is derived from the request type rather than declared separately, so it follows any change to `CheckoutRequest.expectedTotal`.
- The comparison against the server's total is done server-side by minor units. The client only echoes the displayed values.
