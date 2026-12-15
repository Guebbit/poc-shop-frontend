---
source: tests/e2e/specs/journeys/in8b-staff-are-told-a-dead-endpoint-was-switched-off.cy.ts
source_sha256: 7da0b6e9dc0714b5c3fafed5b1d149a93c7418a811f0bb14b17925d063446d2a
context_sha256: eb4193125ecc8f7a9eddc7b6908dfe483594759a4a89290306d7f50ab6a2fc13
generated_at: 2026-12-14T14:09:19.363914+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/in8b-staff-are-told-a-dead-endpoint-was-switched-off.cy.ts

## Purpose
Cypress end-to-end journey (IN8b) verifying that when a webhook subscription's endpoint is dead and the retry ladder switches it off, the manager's notification inbox receives a staff work notice, `notifications.staff.webhook-disabled`, that names the subscription. It continues the IN8 switch-off scenario and adds the part that depends on the notifications module. It requires the modules `notes`, `notifications`, and `webhooks`, and runs on the demo backend only.

## Key elements
- **`describe('IN8b · …')`** with a `beforeEach` that visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **The single `it`**, in three steps:
  1. As `manager`, subscribe a sink URL (`/in8b-dead`) to `note.published` via `POST /webhooks/subscriptions`, and keep the returned `id`.
  2. Publish 2 notes and walk the ladder. Travel forward `THREE_DAYS_MS`, publish 3 more notes, and walk the ladder again. Assert `stateOf(subscriptionId).enabled` is `false`.
  3. Poll the manager's `GET /notifications` with `eventually` until an item has `code === 'notifications.staff.webhook-disabled'` and `params.subscriptionId` equal to the subscription's id. Then assert such an item exists.
- **`cy.skipUnlessDemo()`** skips the test outside the demo.

## Relationships
- `tests/support/e2e/harness.ts`: provides `forgetWebhooks()`, called before subscribing to reset webhook state.
- `tests/support/e2e/integrator.ts`: provides `sinkEndpoint` (creates the dead endpoint URL), `publishNotes` (triggers deliveries), `walkTheLadder` (runs the retry sweep), `stateOf` (reads subscription state), `THREE_DAYS_MS`, and the `SubscriptionState` type.
- `tests/support/e2e/steps.ts`: provides `eventually`, which retries the inbox query until the predicate holds.

## Notes
- The demo-only custom commands are `cy.travel` (moves the demo backend's clock) and `cy.runJob` (the job lever that pulls the retry sweep). The header comment names both. This file calls only `cy.travel` directly. `cy.runJob` is presumably used inside `walkTheLadder`.
- The subscription id is captured into a closure variable, and later steps are wrapped in `cy.then(...)` so they read it after it is set.
- The inbox predicate is written twice: once as the polling condition and once in the final `expect`, which has the message "the staff notice for the switch-off".
