---
source: src/modules/notes/tests/e2e/roles.cy.ts
source_sha256: fcad9b35f62de17c3a0ff2e21d886c0aa275c612932ad293d514207f3910eb93
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T11:35:07.218763+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/e2e/roles.cy.ts

## Purpose
Cypress e2e spec that checks who may open the note pages. Each persona walks the listed pages and buttons, and the browser must match what that persona's own permission rules say. It sits inside the notes module so that deleting the module also deletes its role sweep. It also includes one hand-written test for a record owned by another author.

## Key elements
- **`sweepRoles('note', [...])` call**: runs the role sweep with two cases.
  - `notes list`: route `/en/notes`, requires `read Note`, page root `#notes-list-page`. It has a `[data-test=note-create]` button that requires `create Note`.
  - `note create`: route `/en/notes/create`, requires `create Note`, page root `#note-create-page`.
- **`ADMIN_PUBLISHED`**: the id `65e1a0000000000000000e04` of the admin's seeded published note.
- **`describe('note, another author’s record')`**: a `beforeEach` visits `/en` and calls `cy.restore()`.
  - The one test logs in as `moderator` with `cy.loginAs()` and visits `/en/notes/<ADMIN_PUBLISHED>`.
  - It asserts that `#note-target` exists.
  - It asserts that `[data-test=note-go-to-edit]`, `[data-test=note-delete]` and `[data-test=note-status-actions]` do not exist.

## Relationships
- Imports `sweepRoles` from `tests/support/e2e/role-sweep.ts`. That helper runs the sweep for each persona. This file only supplies the case list.

## Notes
- The moderator holds `display:Note`, so they can read everyone's notes. They hold `update` and `delete` only on their own rows. The row's `actions` therefore switch the edit, delete and status controls off.
- The `can` pairs are `[action, subject]` tuples, such as `['read', 'Note']`.
- Routes are hardcoded under the `/en` locale.
- `cy.restore()` and `cy.loginAs()` are custom Cypress commands that are not defined in this file.
