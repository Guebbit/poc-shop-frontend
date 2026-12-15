---
source: src/modules/inventory/tests/e2e/roles.cy.ts
source_sha256: 1fe205f3e95b8ff25a2d4d4af44f1915baa73334cbb913e0edf835f447533bb1
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T11:19:06.953417+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/e2e/roles.cy.ts

## Purpose
A Cypress end-to-end spec that checks role-based access for the inventory module. For each persona, the browser's behavior (menu entries, page visibility, buttons) must match what that persona's own permission rules say. It is co-located with the module, so deleting the module also deletes its sweep. It holds only the case list. The sweep logic lives in a shared helper.

## Key elements
- `sweepRoles('inventory', [...])`: the only call. It is imported from the shared helper and given the module name plus an array of page cases.
- **`stock board` case**
  - Route `/en/inventory`.
  - Requires `['read', 'StockLevel']`.
  - Menu href `/en/inventory`.
  - Page root `#inventory-page`.
  - Gated buttons:
    - `[data-test=receipt-form]` requires `['create', 'StockMovement']`.
    - `[data-test=sweep-submit]` requires `['sweep', 'StockLevel']`.
- **`preorder board` case**
  - Route `/en/sales/preorders`.
  - Requires `['display', 'Order']`.
  - Menu href `/en/sales/preorders`.
  - Page root `#preorders-board-page`.
  - No button checks.

## Relationships
- Imports `sweepRoles` from `tests/support/e2e/role-sweep.ts`. That helper is where the persona iteration and assertions are implemented. This file only supplies the data: route, permission tuple, menu link, page root selector and optional buttons.

## Notes
- Each `can` value is an `[action, subject]` pair. Per the file's comments, the receipt form and the sweep are separate doors on the same page, so each is gated by its own permission.
- The preorder board is under `/en/sales/...`, not the inventory path, but it is still covered by this module's sweep.
- Routes are hardcoded with the `/en` locale prefix.
