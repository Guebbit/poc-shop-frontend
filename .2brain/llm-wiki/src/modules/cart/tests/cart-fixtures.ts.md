---
source: src/modules/cart/tests/cart-fixtures.ts
source_sha256: 42c50ffeec6f9fc483493f2508f8ab026e674fe329693385a18d4e5f6fa6bdf5
context_sha256: bea8804fbe721217cf3b21ccf1ac599400fd426182fd2e29bcf9e3b85b710cd1
generated_at: 2026-12-14T10:53:48.148517+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-fixtures.ts

## Purpose
Shared typed test fixtures for the cart module's specs. It provides a cart factory for specs that interleave cart answers by hand, and an order factory for what a checkout answers (the `orders` and `wishlist` modules depend on the cart, so they import it from here). Carts are built from their lines, so every total is derived from the lines and specs can compare whole carts instead of hand-copied numbers.

## Key elements
- `UNIT_PRICE` (`'10.00'`): the price every fixture line carries, so `itemsTotal = units × UNIT_PRICE`.
- `aCart(lines, selected?, short = [])`: builds a `CartResponse` as `GET /cart` answers it.
  - `lines` are `[productId, quantity]` pairs, kept in order.
  - `selected` is the chosen shipping method. `'standard'` adds `5.00` shipping, and anything else, including `null`, adds `0.00`. A string value is also set as `shipping.selected`.
  - `short` lists product ids that hold one more than can be bought. Those lines get `quantityAvailable: quantity - 1` and `canIncrease: false`, and the cart becomes not `checkoutable`.
  - The summary is computed with `multiplyDecimal` and `sumDecimals`, with currency `EUR`.
  - An empty cart has `shipping.required: false`, no shipping options, and `checkoutable: false`.
- `NO_ORDER_ACTIONS`: an `OrderActions` object with every flag `false` and `overrideStatus: []`, meaning an order the caller can do nothing to.
- `anOrder(overrides?)`: builds an empty, valid `Order` (id `o1`, user `u1`, status `pending`, all totals `0.00`, `NO_ORDER_ACTIONS`) with `overrides` spread on top. It is built through `contractBody` against the generated `GetOrderByIdResponse` schema, so it parses against that contract.

## Relationships
- Is consumed by the neighboring cart specs. These cover the cart view (first-read skeleton, line warning, double submit, interleavings, shipping radio, stale refusal), the guest cart property test, idempotent calls, and the store specs (add key, checkout key, double seed, interleavings, late answer, stale answer, stock poll).

## Notes
- `aCart` does not take a total. Change the lines and the totals follow.
- The per-line ceiling `LINE_MAX` (10) is private and matches the server's default. `canIncrease` is `quantity < LINE_MAX` and the line is not in `short`.
- Every line is `availability: 'in_stock'`, even a line in `short`. Shortage is expressed only through `quantityAvailable` and `canIncrease`.
- Shipping options are the fixed `SHIPPING_OPTIONS`: `standard` at `5.00` (requires an address) and `pickup` at `0.00`.
