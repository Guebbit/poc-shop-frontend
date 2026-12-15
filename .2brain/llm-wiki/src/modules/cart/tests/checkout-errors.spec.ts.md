---
source: src/modules/cart/tests/checkout-errors.spec.ts
source_sha256: 0fe26ba992cca22155205be6f82ae04e97a826cd8a4b985b7ad9d5d18db928c8
context_sha256: 96cc02b30acf139fb03ef45b3aa9adb9af34cbbed5f62f80d59517650c85d1f2
generated_at: 2026-12-14T10:56:30.149966+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/checkout-errors.spec.ts

## Purpose
Unit tests for `classifyCheckoutError`, which turns a rejected checkout value into a typed "verdict" (`{ kind: ... }`). The tests use no `mount`, Pinia, or HTTP: a rejection goes in and a verdict comes out. Because the rejection crosses a wire boundary untyped, the tests also cover malformed or missing `errors` fields. The file's header comment says that another spec, `cart-view.spec.ts`, covers the view acting on the verdict, while this file checks that the verdict itself is correct.

## Key elements
All tests are in one `describe('classifyCheckoutError')` block, run with Vitest. They cover these cases:

- **Simple code-to-kind mappings** (each expects only `{ kind }`):
  - `CART_CHANGED` → `cart-changed`
  - `CART_ADDRESS_NOT_FOUND` → `address-not-found`
  - `CART_BILLING_ADDRESS_REQUIRED` → `billing-address-required`
  - `CART_SHIPPING_METHOD_WEIGHT` → `shipping-method-weight`
  - `CART_SHIP_TO_COUNTRY_NOT_SUPPORTED` → `ship-to-country-not-supported`
  - `CART_EMPTY` → `cart-empty`
  - `IDEMPOTENCY_IN_FLIGHT` → `in-flight`
  - `CART_PURCHASE_HOLD` → `purchase-hold`. The `details` (until/reason) are deliberately not carried into the verdict.
- **`CART_TOTAL_CHANGED`** → `total-changed` with `expected` and `actual` money objects (`{ amount: string, currency }`). If `details` is missing or malformed, such as a numeric amount (the old minor-units shape) or a non-object `actual`, the kind is still `total-changed` with both values `undefined`.
- **`CART_INSUFFICIENT_STOCK`** → `insufficient-stock` with `lines` (`productId`, `title`, `requested`, `quantityAvailable`). Lines that don't match the shape are dropped instead of throwing.
- **`CART_PRODUCT_UNAVAILABLE`** → `product-unavailable` with `lines`. A missing `title` is kept as `undefined` (a hard-deleted product has none). A line with no `productId` is dropped.
- **`CART_OPEN_ORDER_LIMIT_REACHED`** → `open-order-limit` with `orderIds`. Non-string ids are filtered out, and missing details give `[]`.
- **Server errors:**
  - A bare 500 → `server-error`.
  - A 503 with the API's own codes (`SERVICE_UNAVAILABLE`, `QUERY_TIMEOUT`, via `it.each`) → `server-error`.
  - A body-less 503 → `other`, because it is read as a proxy answering rather than the API.
- **Fallback to `other`:**
  - An unmapped code (`CART_SHIPPING_METHOD_NOT_FOUND`).
  - An `Error` with no `errors` field.
  - A non-object rejection (a string or `undefined`).

## Relationships
- Imports `classifyCheckoutError` from `../domain` (`src/modules/cart/domain/index.ts`), which is the module under test. The implementation lives in `src/modules/cart/domain/checkout-errors.ts`, which the header comment names as the subject of these tests.

## Notes
- Error codes are matched via the `errors[].code` array, with `status` also in the input. The 503 cases show that status and code together decide `server-error` versus `other`.
- The 500 and 503 `server-error` cases are named after a replay concern: "the key would replay it", where the key is the idempotency key. The tests don't show how the replay works.
- Test inputs are plain object literals, not real HTTP or Axios error instances.
