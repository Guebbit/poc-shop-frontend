---
source: src/modules/cart/tests/e2e/resilience.cy.ts
source_sha256: 7121de78dbddaff668ebf48193d90192d741ce66021e0d0da30342e04f43a65a
context_sha256: b16aed7059b08b112c54efd3bf21ba0f56b1376d27ca88139961362ec28725fa
generated_at: 2026-12-14T10:57:44.886375+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/e2e/resilience.cy.ts

## Purpose
Cypress e2e spec that covers the cart's share of the shell's resilience sweep (`tests/e2e/specs/resilience.cy.ts`). It checks that the cart route renders, logs nothing unexpected, and fits the viewport, first with an empty cart and then with one line in it. It deliberately asserts no values (such as prices). A page can log a TypeError or overflow the screen while every value-specific spec still passes.

## Key elements
- `describe('the cart renders whatever it holds')`: the single suite.
- `beforeEach`: visits `/en`, calls `cy.restore()`, then logs in with `cy.loginAs('user')`.
- Empty-cart test: clears the cart with `cy.apiAs('user', 'DELETE', '/cart/items')`, then calls `assertRouteIsHealthy('/en/cart', '#cart-page')`.
- Cart-with-a-line test: clears the cart, then resolves `cy.subjectId('product.inStock')` and POSTs `{ productId, quantity: 1 }` to `/cart/items`. It then runs the same health check and asserts that `[data-test=cart-item]` has length 1.

## Relationships
- Imports `assertRouteIsHealthy` from `tests/support/e2e/resilience.ts`. That helper performs the actual render, console and viewport checks. This file only prepares cart state and supplies the route (`/en/cart`) and the root selector (`#cart-page`).
- Relies on custom Cypress commands (`restore`, `loginAs`, `apiAs`, `subjectId`) defined elsewhere in the test support code.

## Notes
- The only value-like assertion is the line count of 1 in the second test. It confirms the seeded line actually rendered.
- Both tests clear the cart first, so they do not depend on each other or on prior state.
