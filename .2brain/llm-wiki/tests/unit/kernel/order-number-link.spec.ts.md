---
source: tests/unit/kernel/order-number-link.spec.ts
source_sha256: 2477c7d8b7204995106f7b81ae7289250f63235c2bce9eeef93ca4c1b54643cc
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:53:53.924894+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/order-number-link.spec.ts

## Purpose
Vitest unit spec for `useOrderNumberLink` (`src/kernel/order-link.ts`), the composable the tasks page uses to link to the staff orders list filtered by the order number a task quotes. The link is offered only when the build includes that list.

## Key elements
- **`routed`**: module-level `string[]` of route names the stubbed router reports as registered. It is reset to `[]` in `beforeEach`.
- **`vi.mock('vue-router', ...)`**: replaces `useRouter` with a stub whose `hasRoute(name)` checks membership in `routed`.
- **Test "links a number to the staff orders list filtered by it"**: with `SalesOrders` registered, `useOrderNumberLink()('2026-000041')` matches `{ name: 'SalesOrders', query: { orderNumber: '2026-000041' } }`.
- **Test "gives nothing for a build without the staff list, or without a number"**: returns `undefined` when `SalesOrders` is not registered. It also returns `undefined` when the number is `undefined`, even with `SalesOrders` registered.

## Relationships
- Imports `useOrderNumberLink` from `@/kernel/order-link`, the unit under test.
- Mocks `vue-router`, so no real router is used. Its only behavior is the `hasRoute` stub.

## Notes
- The composable is called as `useOrderNumberLink()` and returns a function that takes the number. This function returns a route location object or `undefined`.
- The route name `SalesOrders` and the query key `orderNumber` are the contract the tests pin down.
- Assertions use `toMatchObject`, so the returned location may carry extra properties.
