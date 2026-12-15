---
source: src/modules/users/tests/e2e/users.visual.cy.ts
source_sha256: 7e0ce7046c3719336ab6e12382cd2a8e723b083c3c144112e391839128db8f75
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T13:07:51.767465+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/e2e/users.visual.cy.ts

## Purpose
Cypress visual-regression spec for the users module. It declares which routes to screenshot and delegates the work to the shared `sweepVisual` helper.

## Key elements
- `sweepVisual('users', [...], 'admin')`: the only call in the file. Its arguments are:
  - `'users'`: the module name.
  - One route entry: `['users-list', '/en/users', '#users-list-page']`. Judging by the values, these are a snapshot name, a URL path and a selector for the page root. The file doesn't say how the helper uses them.
  - `'admin'`: the third argument. It is probably the user role to run as, but the file doesn't say.

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`, which supplies the sweep logic. This file only supplies data.

## Notes
- This spec is not part of `npm run complete`.
- Run it with `npm run test:e2e:visual`.
- Re-record baselines with `npm run test:e2e:visual:update`. Do this only after looking at the diff image.
- To cover more users pages, add entries to the route list.
