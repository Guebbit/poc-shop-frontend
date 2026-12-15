---
source: tests/e2e/specs/journeys/at5-task-filters.cy.ts
source_sha256: d51f58c8027741576654a52d230de69eb29b9de252fec8a8997690b5090915cc
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:51:56.699929+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at5-task-filters.cy.ts

## Purpose
Cypress end-to-end journey "AT5 · Tasks page filters". It checks that the Tasks page's text, email and status filters each narrow the inbox, and that reset restores the full list. The `shop` seed has no tasks, so the test creates three through the API. The file is tagged `// requires-module: tasks`.

## Key elements
- `contact(email, subject, extra?)`: posts to `/tasks` as `admin` through `cy.apiAs`. The body is `email`, `subject` and `message: "Body of <subject>"`, plus any `extra` fields, such as the honeypot `website`.
- `idOf(subject)`: posts to `/tasks/search` with `{ text: subject }` and returns the first item's id as a string. It exists because the write returns no body.
- `search()`: clicks `[data-test=search-submit]`, then calls `cy.settleNetwork()`.
- `describe('AT5 · Tasks page filters')`: its `beforeEach` runs `cy.visit('/en')` and then `cy.restore()`. It holds one `it`, which seeds data and runs the filter checks.

## Test flow
1. Seed three tasks:
   - "Kennel question" from ann@example.com stays new.
   - "Invoice question" from bob@example.com is resolved through `POST /tasks/{id}/resolve`.
   - "Buy now" from bot@example.com is sent with `website: 'https://spam.example'`. The honeypot makes it spam.
2. Call `cy.loginAs('admin')` and `cy.trackNetwork()`, then visit `/en/tasks`. Expect 3 `[data-test=task-item]` elements.
3. **Text:** type "Kennel" into `filter-text`. Expect 1 item, "Kennel question". Click `search-reset` and expect 3.
4. **Email:** type bob@example.com into `filter-email`. Expect 1 item, "Invoice question". Reset.
5. **Status:** use `cy.pickOption` on `filter-status`.
   - Resolved shows "Invoice question" and `task-responded-at` exists.
   - Spam shows "Buy now".
   - New shows "Kennel question".
6. Reset and expect 3 items again.

## Relationships
The graph lists no neighbors. At runtime the file relies on custom Cypress commands defined elsewhere: `apiAs`, `restore`, `loginAs`, `trackNetwork`, `settleNetwork`, `step` and `pickOption`. The file does not show where they are defined. It also depends on the app's `/tasks` API and the Tasks page `data-test` selectors.

## Notes
- The status filter is not reset between the Resolved, Spam and New checks. Each check just picks a new option and searches again.
- The email-filter step resets without re-asserting the count.
