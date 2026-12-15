---
source: src/modules/notes/tests/e2e/note.cy.ts
source_sha256: e594b4a3193da63a8041e29a69f739a084024ee380bed50c79df7779a38d2840
context_sha256: c194cc8f57bff4c4b7369a72fe522c18e4656d3a5868d3088131f949276d0081
generated_at: 2026-12-14T11:34:39.320328+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/e2e/note.cy.ts

## Purpose
Cypress end-to-end spec that drives the real app through the notes module's full loop: an editor writes a note, publishes it, and a stranger reads it, while the lists narrow to whoever is asking. It relies on the backend's demo scenario, which seeds the editor with three notes (one per status) and the admin with one published note. Authoring is staff-only. `roles.cy.ts` covers a customer being turned away, so this file does not.

## Key elements
- `unique()`: builds a per-run unique suffix from the timestamp and a random number, so specs racing the same backend don't collide.
- `editorNote(title)`: creates a note through the API as the editor and yields its id. It exists because `cy.createNote` always creates as the admin, and an editor can't see or edit an admin's note.
- `COVER`: selector `img[alt^="Cover image of"]`, the cover as the note's own pages render it.
- `beforeEach`: visits `/en`, then resets the backend state.
- `describe('Who sees what')`: the editor sees only their own notes, the admin sees everyone's, and the status filter narrows the list (Archived).
- `describe('Write, publish, read')` (tagged `@smoke`):
  - Fills the create form and checks the note opens as a Draft.
  - Intercepts `POST **/notes/*/publish` with a 500 ms response delay, double-clicks publish, and asserts the call happened exactly once and no status error appeared.
  - Opens the public page, logs out and reads it as a stranger, then logs back in and archives it, checking the publication shows "Withdrawn".
  - Checks that a seeded draft's public URL gives no `#note-published-page` and redirects to an `/error/` URL.
- `describe('Edit and delete')`: renames a seeded note through the edit form and checks the list, and deletes a note through the row delete button and the confirm dialog.
- `describe('Cover, stale, sort')`:
  - Uploads a cover with `selectFile` and checks it on the edit page, the note page and the public page.
  - Un-archives a note back to Draft.
  - Refuses a stale save after the note is changed behind the open form, then reloads the latest and saves successfully.
  - Finds a note by text filter and sorts by the Title header, with `sort=title` surviving a reload.
  - A further test, "opens the translations screen…", starts with `note-go-to-edit` checks. The rest of the file was not available to document.

## Relationships
- `tests/support/e2e/images.ts`: supplies `pollForImageSource` and `UPLOAD_PATH`. The cover test uses them to poll an `<img>` (the edit preview and the `COVER` image) until its `src` matches the upload path.

## Notes
- Specs target elements through `data-test` attributes, and seeded notes are addressed by fixed titles and ids (e.g. `65e1a0000000000000000e02` is the editor's seeded draft).
- Before picking a file or typing, the specs wait for the title input to be non-empty. The form hydrates from the record, and hydration would wipe anything entered earlier.
- The list-sorting test creates its notes with `editorNote` without chaining on the result. It then relies on the later UI steps to find them.
