---
source: src/modules/notes/tests/e2e/note.visual.cy.ts
source_sha256: 275e29e3d5b64c70dea6608bebf38076b17ae33e53c26803cc8c2e455716b48c
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T11:34:48.643253+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/e2e/note.visual.cy.ts

## Purpose
Cypress visual-regression route list for the note module. It declares which pages to screenshot and hands them to the shared `sweepVisual` helper. It covers the notes list and detail pages as the demo editor, and the public published-note page as a guest. It relies on the backend's demo scenario to seed the pinned note ids.

## Key elements
- `EDITOR_PUBLISHED` (`65e1a0000000000000000e01`): the editor's seeded published note, used for the detail route.
- `ADMIN_PUBLISHED` (`65e1a0000000000000000e04`): the admin's seeded published note, read by the public page.
- `sweepVisual('note', [...], 'editor')`: runs two routes as the `editor` user:
  - `list` → `/en/notes`, waiting on `#notes-list-page`
  - `detail` → `/en/notes/<EDITOR_PUBLISHED>`, waiting on `#note-target`
- `sweepVisual('note-public', [...])`: runs one route with no user argument, so as a guest. The route is `published` → `/en/notes/published/<ADMIN_PUBLISHED>`, waiting on `#note-published-page`.

Each route is a `[name, path, selector]` tuple. The third element looks like the element that marks the page as ready.

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`. That helper does the actual sweep. This file only supplies the suite name, the route tuples and an optional role.

## Notes
- Not part of `npm run complete`. Run it with `npm run test:e2e:visual`.
- Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image.
- Baselines are recorded inside the pinned image only.
- The hard-coded ids must match what the backend demo scenario seeds. If the seed changes, update them here.
