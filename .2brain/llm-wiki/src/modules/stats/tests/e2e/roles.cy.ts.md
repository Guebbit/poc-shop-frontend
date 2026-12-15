---
source: src/modules/stats/tests/e2e/roles.cy.ts
source_sha256: 90d9b0066c0738cab33f9c9fc94b68bfdbf9101ad32e5242aeb2b4138ab1e243
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T12:53:32.917721+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/e2e/roles.cy.ts

## Purpose
Cypress e2e spec that checks role-based access to the sales stats pages. Each persona visits the listed pages, and the browser's behavior must match what that persona's own permission rules say. It sits inside the stats module, so deleting the module also deletes its sweep. The file is only the case list. The sweep logic lives in the shared helper.

## Key elements
- `sweepRoles('stats', [...])`: the only call. It is imported from `tests/support/e2e/role-sweep` and given the module name `'stats'` and an array of cases.
- Case **sales dashboard**:
  - route `/en/sales/stats`
  - permission `['read', 'Stats']`
  - `menuHref: '/en/sales/stats'`
  - `pageRoot: '#stats-dashboard-page'`
- Case **one product sales**:
  - `route` is a function. It calls `cy.subjectId('product.rich')` and builds `/en/sales/stats/products/${id}`.
  - permission `['read', 'Stats']`
  - `pageRoot: '#stats-product-sales-page'`
  - no `menuHref`

## Relationships
- Depends on `tests/support/e2e/role-sweep.ts` for `sweepRoles`. The helper consumes the case objects (`name`, `route`, `can`, `menuHref`, `pageRoot`). The file itself does not show how the helper uses them.

## Notes
- `route` can be a plain string or a function that returns a Cypress chain. The dynamic case resolves the product id at run time through `cy.subjectId`, which is a custom command.
- Only the dashboard case declares `menuHref`. The product page has none.
- Both cases use the same permission, `['read', 'Stats']`.
