---
source: src/modules/inventory/tests/e2e/resilience.cy.ts
source_sha256: 062bff97dc4fc495b3496919a434a98da8fb9939b8ae55b56d38daccda50913f
context_sha256: b16aed7059b08b112c54efd3bf21ba0f56b1376d27ca88139961362ec28725fa
generated_at: 2026-12-14T11:19:01.616098+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/e2e/resilience.cy.ts

## Purpose
Cypress end-to-end spec that holds the inventory module's share of the shell's resilience sweep (a central spec at `tests/e2e/specs/resilience.cy.ts`, named in the header comment). It checks that the stock board and the preorder board render, log nothing unexpected, and fit the viewport for staff users. Per its header comment, it names no value, for the reason the central file gives.

## Key elements
- `describe('the stock boards render whatever the ledger holds')`: the single suite.
- `beforeEach`: runs `cy.visit('/en')`, then `cy.restore()`.
- The one test, "serves the stock board and the preorder board quietly and inside the viewport":
  - Logs in with `cy.loginAs('admin')`.
  - Calls `assertRouteIsHealthy('/en/inventory', '#inventory-page')`.
  - Calls `assertRouteIsHealthy('/en/sales/preorders', '#preorders-board-page')`.

## Relationships
- Imports `assertRouteIsHealthy` from `tests/support/e2e/resilience.ts`. That helper does the per-route health check. This spec only supplies each route and the selector of its page root.

## Notes
- The preorder board lives under `/en/sales/preorders` but is covered here as part of inventory's share.
- The spec relies on the custom Cypress commands `cy.restore` and `cy.loginAs`, which are defined elsewhere and not visible in this file.
- The spec itself contains no assertions. All checks are inside `assertRouteIsHealthy`, whose details are not shown here.
