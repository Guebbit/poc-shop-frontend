---
source: src/modules/notes/tests/e2e/resilience.cy.ts
source_sha256: eb5639324d5ca8765fecd7662a3f804f127adc21ed76818551594e125b1491a6
context_sha256: b16aed7059b08b112c54efd3bf21ba0f56b1376d27ca88139961362ec28725fa
generated_at: 2026-12-14T11:34:57.536396+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/e2e/resilience.cy.ts

## Purpose
Cypress e2e spec holding the notes module's share of the shell's resilience sweep (`tests/e2e/specs/resilience.cy.ts`). It checks that the notes list, detail, edit and public pages render, log nothing unexpected, and fit the viewport. Per its header comment, it names no value, for the reason the central file gives.

## Key elements
- `EDITOR_PUBLISHED` (`65e1a0000000000000000e01`): the editor's seeded published note, used for the detail and edit routes.
- `ADMIN_PUBLISHED` (`65e1a0000000000000000e04`): the admin's seeded published note, read by the public page.
- `describe('as the editor')`: before each test it visits `/en`, calls `cy.restore()` and runs `cy.loginAs('editor')`. Its three tests cover:
  - `/en/notes`, checked against `#notes-list-page`
  - `/en/notes/<EDITOR_PUBLISHED>`, checked against `#note-target`
  - `/en/notes/<EDITOR_PUBLISHED>/edit`, checked against `#note-edit-page`
- Guest test: after `cy.visit('/en')` and `cy.restore()` with no login, it checks `/en/notes/published/<ADMIN_PUBLISHED>` against `#note-published-page`.

## Relationships
- Imports `assertRouteIsHealthy` from `tests/support/e2e/resilience.ts`. Every test calls it with a route and a selector for the page's root element. The "quiet and inside the viewport" checks happen in that helper, not in this file.

## Notes
- The ids depend on seeded data, so `cy.restore()` must reset the database to the seed state first.
- All routes are under the `/en` locale.
