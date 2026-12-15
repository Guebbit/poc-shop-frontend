---
source: src/modules/orders/tests/e2e/orders.cy.ts
source_sha256: e7eac55aa8ae725000776f37d63d914a3cc5e678b5674651d37112fba90272c3
context_sha256: 69d719a4084c9d96dae574ec0da73f3d5e619960f4af08226b5b62f4594273fc
generated_at: 2026-12-14T11:57:27.426145+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/e2e/orders.cy.ts

## Purpose
Cypress end-to-end spec for the Orders module. It runs against the real app, logs in as seeded users, visits the orders list and detail pages, and asserts on rendered rows, per-role row actions, CSV export, and touch-sized action buttons.

## Key elements
- **`describe('Orders')`**: top-level suite. Its `beforeEach` visits `/en` and calls `cy.restore()` to reset state before each test.
- **`Orders list` (admin)**: logs in as `admin`, visits `/en/sales/orders`, and waits up to 10s for at least one `[data-test=list-row]`. Tests:
  - Page title and row count.
  - Order status and total shown in a row.
  - View and Edit shown on every row. Delete appears only on the canceled order and not on the paid order.
  - Hard delete (`row-hard-delete`) appears only on the canceled unpaid order.
  - CSV export: clicks `[data-test=orders-export]` and intercepts `GET **/orders/export*`. It expects an `authorization` or `cookie` request header, a 200 status, and a `text/csv` content type.
  - Clicking View navigates to a URL containing `/orders/` and shows `#order-target`.
- **`Order detail — the timeline`**: as admin, opens the paid order at `/en/orders/:id`. It expects `[data-test=order-timeline]` with at least one `order-timeline-entry`, and the first entry must have a `data-type` attribute.
- **`Orders list — a non-admin customer`**: logs in as `user`, visits `/en/orders`, and checks that only `row-view` exists, with no edit, delete, or hard-delete.
- **`Orders list — on a touch screen`**: calls `applyViewport('tablet')` and then `applyViewport('desktop')`, reloading the list each time. `row-view` must have class `v-btn--size-large` on tablet and `v-btn--size-small` on desktop.

## Relationships
- Imports `applyViewport` from `tests/support/e2e/apply-viewport.ts`. It is used only in the touch-screen test to switch between the `tablet` and `desktop` viewports.

## Notes
- The touch-screen suite must stay last. A comment says touch emulation leaks into later runs in live Chromium and the desktop pointer is lost.
- The touch test calls `applyViewport` before `cy.visit` because the pointer type is read when the list mounts.
- The row-action gating is described as depending on the `orders.update` and `orders.delete` permissions. The seeded `user` account already has visible orders, so no provisioning is needed.
- The export test accepts either a bearer `authorization` header (JWT mode) or a session `cookie` (cookie mode).
- The spec depends on custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.subjectId`) that are not defined in this file.
- Delete and hard-delete tests filter the list with `?id=<subjectId>`.
