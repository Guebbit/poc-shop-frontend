---
source: tests/e2e/specs/journeys/op14-audit-trail-follows-the-action.cy.ts
source_sha256: 8310ca3b94a02bd5092a95e3601d4c123df5d0c4687d66bf03bad3ef9719dead
context_sha256: f89226a99f37e8670a72c5a7fdb440d633ef928eadfbd469fefbd1421ad031df
generated_at: 2026-12-14T14:11:12.197223+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op14-audit-trail-follows-the-action.cy.ts

## Purpose
Cypress end-to-end journey "OP14 · The audit trail follows the action". An admin publishes a note and edits a user's phone, then opens "history" on the user. The test checks that the audit page is narrowed to that user (no `note.` rows), that the row names the changed field (`phone`) but never its value, and that the "history" button on the note's page narrows the trail to that note. It requires the modules `account, notes, observability, users`. Order history is covered by a separate `op14b` spec.

## Key elements
- `PHONE` — constant `+390000000014`, the value the admin writes and the audit trail must never display.
- `beforeEach` — visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Single test — runs the whole journey:
  1. `publishNote()` creates the note first, and `auditHas(noteId, 'note.status_changed')` confirms its row exists. This ordering makes a page that ignores the target filter fail.
  2. `cy.accountOf('user')` gets the user's email. An admin `POST /users/search` finds the user id, then an admin `PATCH /users/:id` sets the phone.
  3. `auditHas(userId, 'admin.user.updated')` checks the row's `actorRole` is `admin` and its `outcome` is `success`.
  4. Logs in as admin and visits `/en/users/:id`. Clicking `[data-test=user-history]` must land on `/en/audit` with `target=<userId>` in the query. An `admin.user.updated` row must exist, and no row may contain `note.`.
  5. Expands `[data-test=audit-details-toggle]` on that row. `[data-test=audit-details]` must contain `phone` and not the phone value.
  6. Visits `/en/notes/:id` and clicks `[data-test=note-history]`. The search must contain `target=<noteId>`, a `note.status_changed` row must exist, and no row may contain `admin.user.`. `auditRowsFor(noteId)` must not include `admin.user.updated`.

## Relationships
- `tests/support/e2e/integrator.ts` — supplies `publishNote`, which publishes a note and yields its id.
- `tests/support/e2e/steps.ts` — supplies `auditHas`, which asserts an audit row exists for a target and action, and yields the rows. Also supplies `auditRowsFor`, which returns the audit rows for a target.

## Notes
- The test does not assert a row count on the user's audit page. Opening the page writes `admin.user.viewed` after the page's answer, so the count would vary.
- The note is deliberately created before the user is read, so a page that ignored the target would show the note's row and fail the "no `note.`" assertion.
