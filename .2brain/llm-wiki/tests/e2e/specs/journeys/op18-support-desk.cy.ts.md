---
source: tests/e2e/specs/journeys/op18-support-desk.cy.ts
source_sha256: 61bf92d6993b7055e713492b2909464d9be67dd5944a1b59f3e3e23210d3ef96
context_sha256: 8962b51e2f00a5513a690aa856a94325c399e1e75638f9b8eabc05b559409f7c
generated_at: 2026-12-14T14:12:27.577755+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op18-support-desk.cy.ts

## Purpose
Cypress end-to-end journey "OP18 · The support desk". It follows a visitor writing through the contact form, then the `support` role working the task inbox, editing a customer's phone number, and declining a return with a reason. It checks that support's permissions are limited (no create/erase, no two-factor reset, no ban, no Audit page), and that the admin's audit trail records each action under the support role. The file header declares `requires-module: account, tasks, observability, returns, users`.

## Key elements
- `VISITOR`, `NOTE`, `NEW_PHONE`, `DECLINE_REASON`, `DECLINE_MESSAGE`: fixed test data used throughout the story.
- `AuditRowLike` / `TaskLike`: minimal types for the audit rows (`action`, `actorRole`) and tasks (`id`) the test reads.
- `writeToTheShop()`: visits `/en/contact`, fills and submits the form, and asserts no submit error.
- `search()`: clicks the inbox search button and waits for the network to settle.
- `auditedAsSupport(targetId, action)`: uses `eventually` to poll the admin's `GET /audit?target=...` until a row with that action and `actorRole === 'support'` appears.
- Main test: covers the steps below.
  - **Setup:** the visitor writes, and the admin creates two more tasks via the API.
  - **Menu:** support's menu includes users and tasks, and excludes inventory, locales, admin, api-keys and audit. Visiting `/en/audit` shows the home page with an alert.
  - **Inbox:** filtering by text and by status, adding a note, and resolving the task.
  - **Users:** the user list shows edit but no access, delete, hard-delete or create controls. The user detail page shows no history and no two-factor reset. A device-level `POST /users/:id/deactivate` as support returns 403. The phone edit is saved and checked in the audit as `admin.user.updated`.
  - **Returns:** support declines a return, audited as `admin.return.declined`. The customer then sees the reason and message.
  - **Task audit:** the resolved task appears as `admin.task.resolved`.
- Second test: "the inbox is paged". It runs only in demo mode (`cy.skipUnlessDemo()`), creates 12 tasks, and expects 10 on page one and 2 on page two.

## Relationships
- `tests/support/e2e/steps.ts`: provides `adminMenuLinks` (reads the visible admin menu links) and `eventually` (polling assertion helper).
- `tests/support/e2e/harness.ts`: provides `loginDevice` and `requestAsDevice`, used to send a raw API request as support and assert the 403.

## Notes
- The file also relies on custom Cypress commands that are not imported here (for example `cy.restore`, `cy.step`, `cy.loginAs`, `cy.apiAs`, `cy.subjectId`); they are defined elsewhere.
- `beforeEach` visits `/en`, calls `cy.restore()` to reset state, then visits `/en` again.
- Admin-created tasks are made through the API, so the inbox has exactly 3 items before filtering.
- The return is looked up through `cy.subjectId('return.requestedSecond')`, a seeded subject name.
- `DECLINE_REASON` has two stacked doc comments. The first one, which describes the reason given for declining, is stale and the second is the one that applies.
