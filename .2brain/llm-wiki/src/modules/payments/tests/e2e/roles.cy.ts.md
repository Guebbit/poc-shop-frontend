---
source: src/modules/payments/tests/e2e/roles.cy.ts
source_sha256: 22af50b8690983f56dd5e6eb7c9c9354fa21a387484ce143ad23a72eeb868b9b
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T12:14:09.816244+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/e2e/roles.cy.ts

## Purpose
Cypress e2e spec that checks who may open the payments page. Each persona walks the listed pages and buttons, and the browser's behavior must match what that persona's own rules say. It sits inside the payments module, so deleting the module also deletes its sweep. This file is only the case list. The logic lives in a shared helper.

## Key elements
- `sweepRoles('payments', [...])`: the only call. It is imported from `tests/support/e2e/role-sweep` and given the module name plus an array of case definitions.
- The single case, named `payments`, has these fields:
  - `route`: `/en/sales/payments`.
  - `can`: `['display', 'Payment']`, the permission needed to view the page.
  - `menuHref`: `/en/sales/payments`, the menu link target.
  - `pageRoot`: `#payments-list-page`, the element that marks the page as rendered.
  - `buttons`: one entry with selector `[data-test=order-reference-search]` and `can: ['create', 'Payment']`.

## Relationships
- Depends on `tests/support/e2e/role-sweep.ts` for `sweepRoles`. The module header names it as the helper, and this file supplies the data for it. This file does not define how the checks run.

## Notes
- The `can` pairs read as `[action, subject]`, for example `['create', 'Payment']`. The file doesn't say how the helper evaluates them.
- To cover another page or button, add an entry to the array. No test logic needs to change in this file.
