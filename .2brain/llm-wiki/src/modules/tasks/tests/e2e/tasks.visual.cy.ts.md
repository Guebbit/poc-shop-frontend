---
source: src/modules/tasks/tests/e2e/tasks.visual.cy.ts
source_sha256: f4eb865d83eaf14ed7217dcfdfb9e024be8f372b9c9ca4ff8ed26c30b4dbfb1b
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T13:01:51.718058+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/e2e/tasks.visual.cy.ts

## Purpose
Cypress visual-regression spec for the tasks module. It declares the module's list of routes to screenshot and hands them to the shared `sweepVisual` helper, which does the actual capture and comparison.

## Key elements
- `sweepVisual('tasks', [...])`: the only call in the file. The first argument is the sweep name, `'tasks'`. The second is a list of route entries.
- Route entry `['contact', '/en/contact', '#contact-page']`: a name, the path `/en/contact`, and the selector `#contact-page`. Judging by the entry shape, the selector is what the page is checked against. The file doesn't say how the helper uses it.

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`, using a relative path five levels up. All behavior (visiting, waiting, screenshotting, diffing) lives in that helper. This file supplies data only.

## Notes
- This spec is not part of `npm run complete`. Run it with `npm run test:e2e:visual`.
- Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image.
- To cover another page, add an entry to the route array.
