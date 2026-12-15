---
source: src/modules/orders/tests/e2e/resilience.cy.ts
source_sha256: 37e59d82fdabde6c6111afae2c8aae3673265f458be589d84943986103b8052d
context_sha256: b16aed7059b08b112c54efd3bf21ba0f56b1376d27ca88139961362ec28725fa
generated_at: 2026-12-14T11:57:47.843403+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/e2e/resilience.cy.ts

## Purpose
Cypress e2e spec that covers the orders module's part of the shell's central resilience sweep (`tests/e2e/specs/resilience.cy.ts`). It checks that the orders list and a single order's page render, log nothing unexpected, and fit the viewport. It does this for the customer who owns the orders and for the admin who reads the whole ledger. It asserts no specific values.

## Key elements
- `describe('the orders render whatever the ledger holds')`: the single suite. Its `beforeEach` visits `/en` and then calls `cy.restore()`.
- Customer test: runs `cy.loginAs('user')`, then checks `/en/orders` (`#orders-list-page`). It then resolves `cy.subjectId('order.paid')` and checks `/en/orders/${id}` (`#order-target`).
- Admin test: runs `cy.loginAs('admin')`, then checks `/en/sales/orders` (`#orders-list-page`). It then resolves `cy.subjectId('order.otherPending')` and checks `/en/orders/${id}/edit` (`#order-edit-page`).

## Relationships
- Imports `assertRouteIsHealthy` from `tests/support/e2e/resilience.ts`. Each route check goes through it, with a route and a selector for the page's root element.

## Notes
- The routes use the `/en` locale prefix.
- The order IDs come from named fixtures (`order.paid`, `order.otherPending`) rather than hard-coded values.
- The spec also calls `cy.restore`, `cy.loginAs` and `cy.subjectId`. Their definitions are not in this file.
