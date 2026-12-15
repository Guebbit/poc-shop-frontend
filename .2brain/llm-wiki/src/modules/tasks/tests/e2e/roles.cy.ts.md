---
source: src/modules/tasks/tests/e2e/roles.cy.ts
source_sha256: f5f8e8ac4f6f5462837da35c55735721abdfe06ec850a927eca2c74d2d964015
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T13:01:31.386295+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/e2e/roles.cy.ts

## Purpose
A Cypress end-to-end spec that checks who may open the tasks page. Each persona walks the listed pages and buttons, and the browser's behavior must match that persona's own rules. It sits inside the tasks module, so deleting the module also deletes its role sweep. The file holds only the case list. The sweep logic lives in a shared helper.

## Key elements
- `sweepRoles('tasks', [...])` is the only call. It registers the role-sweep tests for the `tasks` module.
- The single case, `tasks page`, has these fields:
  - `route: '/en/tasks'`: the page to visit.
  - `can: ['read', 'Task']`: the permission (action and subject) a persona needs to be allowed in.
  - `menuHref: '/en/tasks'`: the navigation link expected for that route.
  - `pageRoot: '#tasks-page'`: the selector for the page's root element.

## Relationships
- It imports `sweepRoles` from `tests/support/e2e/role-sweep.ts`, reached by a relative path five levels up. That helper does the per-persona walking and checking. This file only supplies the module name and case definitions.

## Notes
- The route is hard-coded to the `/en` locale.
- To cover another page or button, add an entry to the case array. The file's own header describes it as the "case list".
