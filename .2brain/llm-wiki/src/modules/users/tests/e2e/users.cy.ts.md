---
source: src/modules/users/tests/e2e/users.cy.ts
source_sha256: f6cc645a9adfd26e9f40c1197c930be94bd0443200209aa847cb5d15cd9d2097
context_sha256: eb3b657a2b1f7cb87a4d95be689689417d29b9bf2cacb4413a830753c1514fed
generated_at: 2026-12-14T13:07:47.991620+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/e2e/users.cy.ts

## Purpose
Cypress end-to-end spec that drives the real app to cover the functional behavior of the admin-only users module: list, create, edit, soft-delete/restore and hard-delete. Accessibility and visual checks live in separate specs.

## Key elements
- `unique()`: builds a per-run suffix from `Date.now()` and a random number, so specs sharing a backend don't collide on usernames or emails.
- `searchUser(username, deleted)`: does a fresh `cy.visit('/en/users')`, types the username into the filter, picks "Include deleted" or "Not deleted" with `cy.pickOption`, then clicks `search-submit`.
- Top-level `beforeEach`: visits `/en`, runs `cy.restore()`, then `cy.loginAs('admin')`.
- `Users list`: checks the page title and that rows render. It also checks that an active row has view, edit, access, delete and hard-delete actions and no restore action.
- `Create`: fills the real form, submits it, and lands on the new user's detail page. The "verified" tile must not read "Not verified".
- `Edit`: creates a user, opens `/en/users/<id>/edit`, changes the username, and expects the "User updated successfully" toast. After a reload the new value must persist.
- `Delete, restore and hard-delete` (first test): creates a user, then soft-deletes, restores and permanently deletes them. Each step is confirmed through the app dialog and a toast. A fresh search re-verifies the server-side state after the delete, after the restore and after the hard delete.
- `Delete, restore and hard-delete` (second test, mailbox-gated): a customer schedules deletion of their own account, and staff find the row under "Include deleted" with an "erases on" marker. Staff then restore the account, the marker disappears, and the customer is mailed a "Your account is restored" email.

## Relationships
- `tests/support/e2e/commands.ts`: imports `byTemplate`, used to filter the inbox to the restored-account mail. The spec also relies on the custom Cypress commands `restore`, `loginAs`, `pickOption`, `skipUnlessMailbox`, `step`, `accountOf`, `apiAs`, `emailTo` and `env`. They are called but not defined in this file, so presumably they come from the support layer.
- `scripts/e2e/mail-filters.ts`: not imported here. The mailbox test depends on mail-related helpers (`skipUnlessMailbox`, `emailTo`, `byTemplate`), which may relate to that script.

## Notes
- `searchUser` uses a full page load on purpose. `handleDelete` and `handleRestore` each schedule their own reload, so changing the filter right after a row action could race that reload.
- The soft-delete test narrows by username because the seeded data has enough other users that the default page may not show the new one.
- The restore check reads the row's own state (no deleted badge, `row-delete` back in place of `row-restore`). It deliberately does not use the "Not deleted" filter.
- The mailbox test calls `cy.skipUnlessMailbox()` first. The inbox also holds a `deletion-scheduled` mail, so `emailTo` is filtered by template.
- The mail body check for "Our team restored it" runs only when the `liveProfile` env is `true`. The demo outbox keeps only `code:` and `linkUrl:` lines.
- All URLs are hard-coded to the `/en` locale.
