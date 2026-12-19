---
source: src/modules/cart/domain/checkout-errors.ts
source_sha256: 562fafc61b0a794dfc112bc78992642d83f6a4cbc1b1b075771bd621f6dbc59c
context_sha256: e2424ce639f43d1c1c478826df9972900863e2f3b86a7ba70ebef8b0cca2f351
generated_at: 2026-12-19T11:20:47.616467+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/checkout-errors.ts

## Purpose
Classifies a rejected checkout call into a `CheckoutErrorVerdict`, a discriminated union the view uses to decide what to show. The module is pure. It reads `errors[0]` from the error envelope, validates the untrusted wire data, and returns a verdict. It produces no user-facing copy. The documented API shapes are in `docs/modules/cart-checkout.md`.

## Key elements
- `classifyCheckoutError(error: unknown): CheckoutErrorVerdict` is the only runtime export. It looks up the first error item's `code` in `VERDICT_BY_CODE` and calls that entry's builder with the item's `details`. If there is no match and `error.status === 500`, it returns `server-error`. Otherwise it returns `other`.
- `CheckoutErrorVerdict` is the union of verdict kinds:
  - `cart-changed`
  - `total-changed` (carries `expected` and `actual` as `ExpectedTotal | undefined`)
  - `insufficient-stock` (carries `lines`)
  - `address-not-found`
  - `billing-address-required`
  - `shipping-method-weight`
  - `ship-to-country-not-supported`
  - `product-unavailable` (carries `lines`)
  - `tax-rate-missing` (carries `lines`)
  - `open-order-limit` (carries `orderIds`)
  - `purchase-hold`
  - `cart-empty`
  - `in-flight`
  - `server-error`
  - `other`
- `CheckoutShortfallLine`, `UnavailableCartLine` and `MissingRateCartLine` are the line shapes carried by `details.lines`. `UnavailableCartLine.title` is optional because a hard-deleted product has none.
- `VERDICT_BY_CODE` is a `ReadonlyMap` from `ERROR_CODES` to verdict builders. It is a `Map` rather than an object, so a wire `code` such as `toString` cannot resolve to a prototype member.
- Private narrowing helpers:
  - `asShortfallLine`, `asUnavailableLine`, `asMissingRateLine`, `asMoney` and `asOrderId` validate one value and return `undefined` on a shape mismatch.
  - `firstErrorItem` safely reads `error.errors[0]`.
  - `detailOf` reads one field of `details`.
  - `listDetail` maps a list field through a parser and drops invalid entries.

## Relationships
- It imports `ERROR_CODES` from `@api/error-codes` and the `ExpectedTotal` type from `./expected-total`, which it uses for the `total-changed` amounts.
- `src/modules/cart/tests/checkout-errors.spec.ts` covers the classifier.
- The view-side neighbors (`SignedInCart.vue`, `use-checkout-refusals.ts`) and `store.ts` are the likely consumers, since the verdict is meant to drive the view and the classifier takes the value a checkout call threw. Likewise, `idempotent-calls.ts` is probably related through the in-flight and server-error cases. These links are not visible in this file.
- `src/modules/cart/domain/index.ts` is presumably the barrel that re-exports this file.

## Notes
- `cart-empty` and `in-flight` are what a lost answer leads to: the order exists or is being made, and the page still shows the basket.
- `server-error` covers a bare 500 and the API's own 503s (`SERVICE_UNAVAILABLE`, `QUERY_TIMEOUT`). It may or may not have written an order, so only a fresh read of the cart can tell. A body-less 502/503/504 from a proxy has no code, so it falls to `other` and, per the in-file comment, keeps the idempotency key.
- `other` covers refusals with no dedicated UI response, such as `CART_SHIPPING_METHOD_NOT_FOUND` and transport failures. The generic toast is the intended answer for these.
- Malformed `details` degrades rather than throws. Invalid list entries are dropped, and an unparseable `expected` or `actual` amount becomes `undefined`.
- For `purchase-hold`, the reason, date and note are deliberately left out of the verdict. The buyer's own record shows them (`PurchaseHoldNotice`).
