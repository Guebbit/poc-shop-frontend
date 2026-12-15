---
source: src/modules/orders/tests/e2e/roles.cy.ts
source_sha256: c99ff0829a651c2ae9b64c47e2cff9318726ff7d3869077a9aeb5122e221a54f
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T11:57:53.635520+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/e2e/roles.cy.ts

## Purpose
A Cypress e2e spec that checks who may open the staff order pages. For each persona, the browser's behavior must match what that persona's own permission rules say. It sits inside the orders module so that deleting the module also deletes its role sweep. This file only holds the case list. The sweep logic lives in a shared helper.

## Key elements
- `sweepRoles('orders', [...])`: the only call in the file. It is imported from `tests/support/e2e/role-sweep` and takes the module name plus a list of page cases.
- Case `staff orders list`:
  - Route `/en/sales/orders`.
  - Requires `['display', 'Order']`.
  - Has a menu link, `menuHref: '/en/sales/orders'`.
  - Page root is `#orders-list-page`.
  - Buttons checked by selector and required permission:
    - `[data-test=orders-export]` needs `export Order`.
    - `[data-test=order-reference-search]` needs `create Payment`.
    - `[data-test=row-edit]` needs `update Order`.
- Case `order edit`:
  - The route is a function. It resolves the id with `cy.subjectId('order.paid')` and returns `/en/orders/${id}/edit`.
  - Requires `['update', 'Order']`.
  - Page root is `#order-edit-page`.

## Relationships
- Depends on `tests/support/e2e/role-sweep.ts`, which exports `sweepRoles`. That helper runs the cases. This file supplies the data: routes, required `[action, subject]` permissions, menu hrefs, page roots and button selectors.

## Notes
- The `can` pairs are `[action, subject]`. Buttons can require a different permission from the page that contains them. For example, the reference search button is gated on `create Payment`, not on any Order permission.
- A case's `route` can be a string or a function that returns a Cypress chain, as in the edit case, where the id comes from a seeded subject.
- The relative import climbs five directories to reach the shared `tests/` folder.
