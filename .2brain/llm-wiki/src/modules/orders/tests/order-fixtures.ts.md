---
source: src/modules/orders/tests/order-fixtures.ts
source_sha256: 4b4ea5063154f3356d22b908bca39083c6b8cd7db1daae7e9d8b919d93540745
context_sha256: 4a56001285773df67e8aef7b9121e8231bb88c117caf3d7110671ec5143dbb5e
generated_at: 2026-12-14T11:59:21.342791+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/order-fixtures.ts

## Purpose
Typed test-fixture factory for a row of the orders list, used by the `orders` module specs. It builds an `OrderListItem` shaped exactly as `GET /orders` returns it (only the table's fields), so a spec can't depend on an address or line items that the list never carries.

## Key elements
- `anOrderListItem(overrides?)`: returns an `OrderListItem` with default values, with any `Partial<OrderListItem>` overrides spread over them.
  - Defaults: `id: 'o1'`, `orderNumber: '2026-000001'`, `status: 'pending'`, `paymentStatus: 'unpaid'`, `fulfillmentStatus: 'unfulfilled'`, `returnStatus: 'none'`, `totalPrice: '0.00'`, `currency: 'EUR'`, and `actions: NO_ORDER_ACTIONS`.

## Relationships
- The neighboring specs (`order-edit-view.spec.ts`, `order-view.spec.ts`, `orders-list-view.spec.ts`, `store.spec.ts`) are linked to this file in the dependency graph, and are presumably its consumers. The file itself doesn't show what they use.

## Notes
- Imports the `OrderListItem` type from `@types` and `NO_ORDER_ACTIONS` from the cart module's `cart-fixtures.ts` (used as the default `actions`). These are not graph neighbors.
- The whole-order factory `anOrder` is not in this file. It lives with the cart fixtures, because the cart's checkout returns whole orders and `orders` is allowed to import from the cart.
- `totalPrice` is a string (`'0.00'`), not a number, so overrides should pass a string.
