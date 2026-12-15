---
source: src/kernel/order-link.ts
source_sha256: 95be0eb140144764653f647a980910b0eedda9fc138e6de50f8650f39a6eeece
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:05:41.926253+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/order-link.ts

## Purpose
Provides Vue composables that build links to order pages for modules other than `orders`. Because `orders` is a sibling module, the route is looked up by name and only if the current build includes it. When it doesn't, no link is produced and the caller renders plain text.

## Key elements
- `useOrderLink()`: call from `setup`. Returns `(orderId?) => RouteLocationRaw | undefined`. The result is a locale-prefixed link to the `OrderTarget` route with `{ id: orderId }`. It returns `undefined` if the id is falsy or the route isn't registered.
- `useOrderNumberLink()`: call from `setup`. Returns `(orderNumber?) => RouteLocationRaw | undefined`. The result is a locale-prefixed link to the `SalesOrders` route (the staff orders list) with the query `{ orderNumber }`. This takes the order number a customer quotes, not the id. It returns `undefined` if the number is falsy or the route isn't registered.

## Relationships
This file has no graph neighbors. It uses `vue-router` (`useRouter()`) to get the router instance used for the `hasRoute` guard.

## Notes
- Both composables call `useRouter()`, so they must run in component `setup` (or another injection context), not inside the returned function.
- Callers must handle an `undefined` result by rendering plain text.
- The route names `OrderTarget` and `SalesOrders` are hard-coded strings, not imports, so there is no compile-time dependency on the `orders` module.
