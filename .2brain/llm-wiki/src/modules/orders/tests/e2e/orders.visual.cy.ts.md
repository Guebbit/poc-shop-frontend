---
source: src/modules/orders/tests/e2e/orders.visual.cy.ts
source_sha256: 9a0481d3eaff4777aca62f58e7fba7a4041b6ae40f98e2958194663d3586758e
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T11:57:38.593513+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/e2e/orders.visual.cy.ts

## Purpose
Cypress visual-regression spec for the orders module. It declares which routes to screenshot, at which viewports, and which volatile regions to mask. It passes that list to the shared `sweepVisual` helper, which does the capturing and comparing. It is not part of `npm run complete`. Run it with `npm run test:e2e:visual`. Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image.

## Key elements
- `sweepVisual('orders', [...], 'user')`: the only call in the file. The arguments are the suite name, the list of route entries, and a trailing `'user'` argument.
- `orders-list` entry:
  - Route `/en/orders`, ready when `#orders-list-page` exists.
  - Viewports: desktop, phone and tablet. The DataTable stacks cards on a phone and stays a table on a tablet.
  - Redacts table columns 1, 5 and 6 (`td:nth-child(1|5|6)`), because the demo orders are generated at boot with fresh ids and dates relative to today.
- `order, awaiting transfer` entry:
  - The route is a function: `cy.subjectId('order.awaitingTransfer')` yields an id, which becomes `/en/orders/<id>`.
  - Ready when `#order-target` exists.
  - Viewport: phone only.
  - It captures the post-checkout page, with the payment panel and transfer instructions.
  - It redacts `.detail-hero p.uppercase` and `.detail-hero h2`, because the hero shows the per-run order id twice.

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`, which runs the sweep over the entries defined here.

## Notes
- Entry fields: `name`, `route` (a string or a function returning a Cypress chain), `readySelector`, `viewports`, `redact` (selectors to mask).
- Redaction exists because the data is non-deterministic. If you add a route that shows generated ids or relative dates, mask those elements or the diffs will be flaky.
- The meaning of the `'user'` argument is not visible here. Check `visual-sweep.ts`.
- The `cy.subjectId` command is used but not defined in this file.
