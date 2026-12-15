---
source: tests/e2e/specs/journeys/in8-an-endpoint-that-never-answers.cy.ts
source_sha256: f4286a1ac26abb72876470eb396fad50d879cbf2d76b0dbe12dd43e817d0a7ff
context_sha256: eb4193125ecc8f7a9eddc7b6908dfe483594759a4a89290306d7f50ab6a2fc13
generated_at: 2026-12-14T14:09:12.260467+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/in8-an-endpoint-that-never-answers.cy.ts

## Purpose
Cypress end-to-end journey "IN8" for the webhooks module (requires modules `account`, `notes`, `webhooks`). It verifies that a subscription pointed at a dead address has its deliveries retried down the ladder and ending `exhausted`. The subscription then auto-disables only after five consecutive failed chains with the first at least three days old. A manager can fix the URL, re-enable it, and replay an exhausted delivery successfully. It is demo-only, because it moves the backend clock and triggers the retry sweep.

## Key elements
- **Single `describe` / one `it`**: a sequential scenario narrated with `cy.step(...)`. It starts with `cy.skipUnlessDemo()`.
- **`beforeEach`**: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **Scenario flow**:
  1. Subscribe a dead URL (`sinkEndpoint('/in8-dead')`, whose path contains `dead` so the sink answers 503) through `POST /webhooks/subscriptions` as manager, for `note.published`.
  2. Publish 2 notes, walk the ladder, and assert both deliveries are `exhausted`. The subscription is still enabled with `consecutiveFailures === 2`.
  3. `cy.travel(THREE_DAYS_MS)`, publish 3 more notes, and walk the ladder. The subscription is now disabled, with `disabledAt` set and at least 5 failures.
  4. UI check on the detail page for "Auto-disabled" / "Auto-disabled at". Admin audit query for `system.webhook_subscription.auto_disabled`.
  5. Publish another note: the seeded healthy subscription gets a new row, the disabled one gets none.
  6. Edit the URL to `/in8-alive` through the form, then re-enable with `setEnabledOnTheDetailPage`. Assert `enabled`, `consecutiveFailures === 0` and no `disabledAt`.
  7. Replay the first exhausted row as admin. It should reach `succeeded`, and the alive address should have received at least one request.

## Relationships
- `tests/support/e2e/harness.ts`: provides `forgetWebhooks()`, called at the start so the receiver is up and a dead path answers 503 instead of refusing the connection.
- `tests/support/e2e/integrator.ts`: supplies most of the helpers: `sinkEndpoint`, `publishNote(s)`, `walkTheLadder`, `expectExhausted`, `stateOf`, `deliveriesOf`, `deliveryNow`, `seededSubscription`, `setEnabledOnTheDetailPage`, `receivedAtLeast`, `THREE_DAYS_MS` and the `SubscriptionState` type.
- `tests/support/e2e/steps.ts`: provides `eventually`, which polls until the seeded subscription gets a new delivery row.

## Notes
- Custom Cypress commands used here (`cy.restore`, `cy.travel`, `cy.runJob`, `cy.apiAs`, `cy.loginAs`, `cy.step`, `cy.skipUnlessDemo`) are defined elsewhere. `cy.runJob` is only mentioned in the header comment, and the retry sweep is pulled through `walkTheLadder`.
- The retry ladder is 5 s, 5 min, 30 min, 2 h and 10 h, giving six attempts per delivery.
- Values captured in `.then` callbacks (`subscriptionId`, `deadUrl`, `aliveUrl`, `firstRows`) are read inside later `cy.then` blocks so they are resolved at run time.
- Re-enabling is a separate action on the detail page, not part of the edit form submit.
