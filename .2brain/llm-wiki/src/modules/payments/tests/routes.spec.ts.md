---
source: src/modules/payments/tests/routes.spec.ts
source_sha256: 0dedf1e4809923566680e37350e5c542dcba6e540f69ec08f5355eb386282138
context_sha256: 2b9105c0adc09942af282bafcb9f7838d34d73c2f8a3fe209e5f85f77732dd58
generated_at: 2026-12-14T12:17:20.137355+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the access metadata declared by the payments module's routes. It makes sure the staff page is gated on the staff action (`display`) on `Payment`. The module doc explains why: `read:Payment` answers `can` for a customer, so it would let a customer in.

## Key elements
- `byName(name)`: a local helper that finds a route record in the imported `routes` array by its `name`. It returns `RouteRecordRaw | undefined`.
- `describe('payments route access')`: contains two tests.
  - The first checks that the `PaymentsList` route's `meta` matches `{ access: 'auth', can: ['display', 'Payment'] }`. It uses `toMatchObject`, so other meta keys are allowed.
  - The second checks that the route names are exactly `['PaymentsList']`. Adding or removing a payments route makes it fail until the spec is updated.

## Relationships
- Imports the default export (the route array) from `../routes` (`src/modules/payments/routes.ts`) and asserts on it. It doesn't mock anything.
- Uses `RouteRecordRaw` from `vue-router` as a type only.

## Notes
- The second test works as a guard. A new payments route has to be added to this spec's expected list, and its access has to be asserted, before the spec passes.
- The `can` tuple is `[action, subject]`. The spec requires the action to be `display`, not `read`.
