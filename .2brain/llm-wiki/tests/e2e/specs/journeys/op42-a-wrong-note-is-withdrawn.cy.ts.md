---
source: tests/e2e/specs/journeys/op42-a-wrong-note-is-withdrawn.cy.ts
source_sha256: 713df7c1169e6c3ceef4cfaa8edbdefb39aef173b9f79937e20f3013997a097f
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:17:36.792356+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op42-a-wrong-note-is-withdrawn.cy.ts

## Purpose
A Cypress end-to-end journey (OP42) verifying that a staff-written private note on an order's timeline is never visible to the buyer. It also verifies that removing the note's text leaves a text-less row behind, so the timeline still shows that a note was written. The file declares `// requires-module: account, orders`.

## Key elements
- `NOTE`: the note text staff write (`'Buyer asked us to hold it until Friday'`). The test checks that it never reaches the buyer's page.
- `EntryLike`: minimal interface for a timeline entry (`type`, optional `text`), used to type API responses.
- `NOTE_ROW`: selector for the staff-only row, `[data-test=order-timeline-entry][data-type=note_added]`.
- `describe('OP42 · A wrong note is withdrawn')`:
  - `beforeEach`: visits `/en`, calls `cy.restore()`, then visits `/en` again.
  - A single `it` runs the whole story against the `order.paid` subject, resolved with `cy.subjectId`. It is organised in `cy.step` blocks:
    1. **Admin writes the note.** The admin types into `order-timeline-note-text`, submits, and sees exactly one note row containing the text.
    2. **Buyer checks.** The `user` account sees the `created` row but no note row, and the note text appears nowhere on the page. `GET /orders/{id}/timeline` as `user` returns a non-empty list with no `note_added` entry.
    3. **Admin removes the text.** The remove button is clicked. The row stays, but `order-timeline-text` and `order-timeline-note-remove` are gone, and the note text appears nowhere.
    4. **API check.** The admin's timeline API still has a `note_added` entry, and it has no `text` property.
    5. **Buyer again.** The buyer still sees no note row.

## Relationships
No dependency-graph neighbors; the file is self-contained and imports nothing. It depends on `data-test` attributes in the order timeline UI, and on custom Cypress commands that the file calls but doesn't define.

## Notes
- The buyer-side checks cover both the rendered page and the API response, so a note leak through either one fails the test.
- After removal, the `note_added` row must still exist. Only the text and the remove button disappear.
- Roles are switched mid-test with `cy.switchUser`, after the initial `cy.loginAs('admin')`.
