---
source: src/modules/tasks/tests/e2e/tasks.cy.ts
source_sha256: d9e578264d0cb71e4df957cdd314c79a624c3c62c50f0f0a76823dbfc45a4e30
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:01:46.957059+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/e2e/tasks.cy.ts

## Purpose
Cypress end-to-end spec for the tasks module. It drives the real app the way a visitor and then an admin would. A message is submitted through the public contact form, then read back and managed on the admin tasks page. The demo profile seeds no tasks, so the contact form itself creates the fixture for each test.

## Key elements
- `describe('Tasks')`: the single suite. Its `beforeEach` runs `cy.visit('/en')` and then `cy.restore()` to reset state.
- **Form to inbox**: submits the contact form, then navigates to `/en/tasks` through the app menu. It asserts one `task-item` containing the subject. Navigation stays in one page session, with no reload.
- **Honeypot**: fills the hidden `contact-website` field with `{ force: true }`. The visitor still sees "Message sent", but the task appears with status "Spam".
- **Delete**: intercepts `DELETE **/tasks/*` and expects a 204. It confirms through `app-dialog-confirm`, checks the "Task deleted" notice, and reloads to confirm the row stays gone. The inbox reads via `POST /tasks/search`, so no browser cache can bring the row back.
- **Delete declined**: clicking `app-dialog-cancel` leaves the task in place.
- **Notes**: intercepts `POST **/tasks/*/notes` and checks that the request body is `{ body: ... }`. After a reload the note must still show, so it was read from the server.
- **Take**: `task-take` assigns the task to the viewer, and `task-assignee` appears.
- **Resolve**: `task-resolve` sets the status to "Resolved". `task-responded-at` appears, set by the backend and never sent by the UI.
- **Empty form**: the submit shows field errors (`.v-messages__message`), and an intercepted `POST {apiUrl}/tasks` is never called.
- **Access control**: a plain `user` visiting `/en/tasks` lands on `#home-page` with a visible `.v-alert[role=status]`, and the inbox search is never requested. A guest lands on `#login-page` with `continue=` in the URL.

## Relationships
The graph lists no neighbors, so the file has no tracked dependencies. It is a black-box spec that interacts with the running app only through `data-test` selectors and routes (`/en/contact`, `/en/tasks`, `/en/`) and the backend endpoints it intercepts.

## Notes
- Most tests repeat the same contact-form submission as setup. This is deliberate, because the inbox starts empty.
- The forbidden notice is asserted only as visible, not by its wording. Where the user landed (`#home-page`) is the real assertion, since a blank error page would also have no inbox.
- The empty-form and plain-user tests assert zero requests with `@alias.all`, read only after the visible outcome has appeared.
