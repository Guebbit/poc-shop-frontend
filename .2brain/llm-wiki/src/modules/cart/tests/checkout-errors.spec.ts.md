---
source: src/modules/cart/tests/checkout-errors.spec.ts
source_sha256: de1409b2f95902c24456d6f42dcc52885bf6a5e71273632f2be98e00412ea80e
context_sha256: 96cc02b30acf139fb03ef45b3aa9adb9af34cbbed5f62f80d59517650c85d1f2
generated_at: 2026-12-19T11:22:30.550898+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/checkout-errors.spec.ts

## Purpose
Unit tests for `classifyCheckoutError`, the function in `src/modules/cart/domain/checkout-errors.ts` that turns a rejected checkout value into a typed verdict. The tests need no `mount`, Pinia or HTTP. Per the header comment, a separate `cart-view.spec.ts` checks that the view acts on the verdict, and this file checks that the verdict is correct. It also covers malformed or missing `errors` fields, because the value crosses a wire boundary untyped.

## Key elements
All tests are in one `describe('classifyCheckoutError')` block. Each passes a rejection-shaped object (`{ status, errors: [{ code, ... }] }`) and asserts the returned `{ kind, ... }` verdict.

- **Simple code-to-kind mappings:**
  - `CART_CHANGED` → `cart-changed`
  - `CART_ADDRESS_NOT_FOUND` → `address-not-found`
  - `CART_BILLING_ADDRESS_REQUIRED` → `billing-address-required`
  - `CART_SHIPPING_METHOD_WEIGHT` → `shipping-method-weight`
  - `CART_SHIP_TO_COUNTRY_NOT_SUPPORTED` → `ship-to-country-not-supported`
  - `CART_EMPTY` → `cart-empty`
  - `IDEMPOTENCY_IN_FLIGHT` → `in-flight`
  - `CART_PURCHASE_HOLD` → `purchase-hold`, with the `until` and `reason` details deliberately not carried into the verdict.
- **`CART_TOTAL_CHANGED`:**
  - The verdict is `total-changed`, carrying `expected` and `actual` money values (`{ amount: string, currency }`).
  - If `details` is missing or malformed, the verdict is still `total-changed` with both fields `undefined`. A numeric `amount` (the old minor-units shape) counts as malformed.
- **Line-list verdicts:**
  - `CART_INSUFFICIENT_STOCK` → `insufficient-stock`, with lines of `productId`, `title`, `requested` and `quantityAvailable`.
  - `CART_PRODUCT_UNAVAILABLE` → `product-unavailable`. A line may have no `title`, which is kept as `undefined` because a hard-deleted product has none.
  - `CART_TAX_RATE_MISSING` → `tax-rate-missing`, with lines that include `taxClass`.
  - For all three, a line that doesn't match the expected shape is dropped, not thrown on. This gives `lines: []` when every line is invalid.
- **`CART_OPEN_ORDER_LIMIT_REACHED`:** the verdict is `open-order-limit` with `orderIds`. Non-string ids are filtered out, and missing `details` gives `[]`.
- **Server errors:**
  - A bare 500 with no errors → `server-error`.
  - A 503 with `SERVICE_UNAVAILABLE` or `QUERY_TIMEOUT` (via `it.each`) → `server-error`.
- **Fallback to `{ kind: 'other' }`:**
  - A body-less 503.
  - An unmapped code (`CART_SHIPPING_METHOD_NOT_FOUND`).
  - An `Error` with no `errors` field.
  - Non-object rejections (`'rejected'`, `undefined`).

## Relationships
- Imports `classifyCheckoutError` from `../domain`, the barrel `src/modules/cart/domain/index.ts`. That barrel exposes the implementation in `src/modules/cart/domain/checkout-errors.ts`, which is the module under test.

## Notes
- A body-less 503 is deliberately classified as `other`, not `server-error`. The test comment says a proxy answered, not the API. Only the API's own 503 codes count as `server-error`. The `it.each` test title says the idempotency key "would replay it".
- The `server-error` verdict is described as meaning the order "may or may not" have been written.
- `CART_EMPTY` is described as the sign that a lost answer hid an order.
- Malformed input should never throw. It should degrade to an empty list, `undefined` fields or `other`.
