---
source: src/modules/cart/domain/checkout-errors.ts
source_sha256: 92f66bb1d96e89771b998752261a912f61e09e957307919736a462203ca1c352
context_sha256: e2424ce639f43d1c1c478826df9972900863e2f3b86a7ba70ebef8b0cca2f351
generated_at: 2026-12-14T10:50:41.546114+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/checkout-errors.ts

## Purpose
Classifies a rejected checkout call into a `CheckoutErrorVerdict`, one of the API's documented refusal shapes. It is pure. It reads `errors[0]` from the rejected value and returns a verdict. It produces no user-facing copy, because the view decides what each verdict says and does. All wire data is treated as untrusted and narrowed field by field.

## Key elements
- `classifyCheckoutError(error)`: the only function exported as a value. It looks up the first error item's `code` in `VERDICT_BY_CODE` and, if found, builds the verdict from `details`. Otherwise a bare `status === 500` gives `server-error`, and anything else gives `other`.
- `CheckoutErrorVerdict`: a discriminated union on `kind`. Its kinds are:
  - `cart-changed`
  - `total-changed`, which carries `expected` and `actual` as `ExpectedTotal | undefined`
  - `insufficient-stock`, which carries `lines`
  - `address-not-found`
  - `billing-address-required`
  - `shipping-method-weight`
  - `ship-to-country-not-supported`
  - `product-unavailable`, which carries `lines`
  - `open-order-limit`, which carries `orderIds`
  - `purchase-hold`
  - `cart-empty`
  - `in-flight`
  - `server-error`
  - `other`
- `CheckoutShortfallLine`: a line of `CART_INSUFFICIENT_STOCK`, with `productId`, `title`, `requested` and `quantityAvailable`. A `quantityAvailable` of 0 means sold out or off sale.
- `UnavailableCartLine`: a line of `CART_PRODUCT_UNAVAILABLE`, with `productId` and an optional `title`. The title is absent for a hard-deleted product.
- `VERDICT_BY_CODE` (private): a `Map` from `ERROR_CODES.*` to verdict builders.
- Private narrowing helpers:
  - `asShortfallLine`, `asUnavailableLine`, `asMoney` and `asOrderId` validate individual wire values.
  - `firstErrorItem` duck-types `errors[0]`.
  - `detailOf` reads one field of `details`.
  - `listDetail` parses a list field and drops invalid entries.

## Relationships
- `./expected-total`: supplies the `ExpectedTotal` type used by `total-changed`. `asMoney` returns `{ amount, currency }` strings in that shape.
- `@api/error-codes`: provides the `ERROR_CODES` constants that key the verdict map.
- `src/modules/cart/composables/use-checkout-refusals.ts`, `src/modules/cart/components/SignedInCart.vue`, `src/modules/cart/store.ts`, `src/modules/cart/idempotent-calls.ts` and `src/modules/cart/domain/index.ts`: these are graph neighbors, so they are linked to this file by the dependency graph. The file's own comments say the verdict feeds the view and that the error it classifies comes from a checkout call. The neighbors' exact roles are not visible here.
- `src/modules/cart/tests/checkout-errors.spec.ts`: the spec for this module.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts`: also a graph neighbor. This file shows no direct interaction with it.

## Notes
- `VERDICT_BY_CODE` is a `Map`, not an object, so a wire-supplied `code` such as `toString` cannot resolve to an inherited property.
- Malformed detail payloads degrade rather than throw. Invalid lines are dropped, and `total-changed` fields become `undefined`.
- `cart-empty` and `in-flight` are what a lost answer leads to. The order already exists or is being made, but the page still shows the basket.
- `server-error` covers a bare 500 and the API's own 503s (`SERVICE_UNAVAILABLE`, `QUERY_TIMEOUT`). It may or may not have written an order, so only a fresh cart read can tell.
- A body-less 502/503/504 from a proxy has no code and so falls to `other`. The comments say such a response still keeps the idempotency key.
- `other` deliberately covers refusals with no dedicated UI response, such as `CART_SHIPPING_METHOD_NOT_FOUND` and transport failures. The generic toast handles those.
- `purchase-hold` carries no details. The view shows the reason, date and note from the buyer's own record (`PurchaseHoldNotice`).
