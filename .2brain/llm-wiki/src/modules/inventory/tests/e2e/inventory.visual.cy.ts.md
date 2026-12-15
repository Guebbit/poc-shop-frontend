---
source: src/modules/inventory/tests/e2e/inventory.visual.cy.ts
source_sha256: 577c8001538013e3f5769ba9834a42e32db236a31d563084b354297d72daa30e
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T11:18:36.816855+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/e2e/inventory.visual.cy.ts

## Purpose
Cypress visual-regression spec for the inventory module's single screen, the ledger. It is the module's "screen list": it declares which routes, viewports and ready-selectors to capture. The shared sweep helper does the actual work. Baselines are stored in `__snapshots__/` next to this file, so removing the module also removes its baselines.

## Key elements
- `sweepVisual('inventory', [...], 'admin')` is the only call in the file. It takes a suite name, a list of screens and a role.
- Screen `inventory-ledger`:
  - Route: `/en/inventory`.
  - `readySelector`: `[data-test=level-row]`.
  - Viewports: `desktop` and `phone`.
  - The phone view covers the stacked table plus the movement form, which the comment ties to warehouse-floor use.
- The third argument, `'admin'`, is passed as-is. The file doesn't show what it controls, but the comment calls this a "staff screen".

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`, which holds the sweep logic. This file only supplies the data.

## Notes
- This spec is not part of `npm run complete`. Run it with `npm run test:e2e:visual`.
- Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image. Re-recording blindly makes the suite worthless.
- The ready selector is a board row (`level-row`), not the page shell. A baseline of the loading state would be stable but meaningless and would never fail.
