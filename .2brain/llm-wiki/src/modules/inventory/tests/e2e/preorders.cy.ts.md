---
source: src/modules/inventory/tests/e2e/preorders.cy.ts
source_sha256: bb343cc9f4173816c2e3878423b9de0e600530d8a0f8da60ecce38ff947bf4fc
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T11:18:52.644572+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/e2e/preorders.cy.ts

## Purpose
A Cypress end-to-end spec for the staff preorder board at `/en/sales/preorders`, run against the real backend. It checks that the page puts the right views on screen: the two tabs, the filters on the second tab, the tab kept in the URL, and the redirect of non-staff users. It does not test which orders count as late. The backend's own tests cover that rule. The file is typed and linted, and the live e2e pass runs it.

## Key elements
- `describe('Preorders board')` is the top-level suite. Its `beforeEach` visits `/en` and calls `cy.restore()` to reset state.
- **As an administrator** logs in with `cy.loginAs('admin')`, visits `/en/sales/preorders`, and waits for `#preorders-board-page`. It has three tests:
  - **Two tabs:** `preorders-tab-products` and `preorders-tab-orders` both exist, and the products view (`preorder-products`) is visible first.
  - **Tab in the URL:** clicking the orders tab adds `tab=orders` to the URL and shows `preorder-orders`. After `cy.reload()`, the orders view is still shown.
  - **Filters:** on the orders tab, the Late (`preorder-filter-late`) and Due-soon (`preorder-filter-due-soon`) checkboxes are each checked, then unchecked. After each check, `preorder-orders` must stay visible.
- **As a customer** logs in with `cy.loginAs('user')` and visits the preorders URL. The test expects `#home-page` to exist and the pathname to equal `/en`.

## Relationships
No dependency-graph neighbors. The file is self-contained and imports nothing. It finds elements through `data-test` attributes and page-level IDs.

## Notes
- Filter checkboxes are driven with `check`/`uncheck` and `{ force: true }` on the nested `input`.
- The filter test only asserts that the orders list stays visible. It does not check which rows the filters return.
- The `/en` visit and `cy.restore()` run before every test, including the customer one.
