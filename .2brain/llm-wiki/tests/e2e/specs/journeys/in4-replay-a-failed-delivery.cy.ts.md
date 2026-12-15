---
source: tests/e2e/specs/journeys/in4-replay-a-failed-delivery.cy.ts
source_sha256: ffe2a1a4c3d191a05a7e02f4550c42f0bb8cc4d834feca996ab0f3ed3f2a5d11
context_sha256: eb4193125ecc8f7a9eddc7b6908dfe483594759a4a89290306d7f50ab6a2fc13
generated_at: 2026-12-14T14:08:31.632064+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/in4-replay-a-failed-delivery.cy.ts

## Purpose
Cypress journey test "IN4 · Replay a failed delivery". It covers the two ways a webhook delivery can fail and what an admin does about each from the delivery log. Replays against a down endpoint count as extra attempts. Replays against a switched-off subscription are refused until the subscription is switched back on. The test needs the `account`, `notes` and `webhooks` modules (`// requires-module`). Replay is synchronous, so no broker is needed.

## Key elements
- `DEAD_PATH` (`/in4-dead`): a path on the receiver's own origin. The SSRF guard exempts that origin, and both sinks answer any path containing `dead` with 503.
- `DOWN`: regex `/ECONNREFUSED|Endpoint answered 5\d\d/`. It matches the error a delivery to the dead endpoint reports, whether no receiver is listening (demo) or the receiver returns a 5xx.
- `replayButtonOf(deliveryId)`: finds the `webhook-delivery-replay` button whose `aria-label` contains the delivery id.
- `replayInTheLog(deliveryId)`: intercepts `POST **/webhooks/deliveries/*/replay`, clicks Replay and waits for a 200.
- `openTheLogOf(subscriptionId)`: visits `/en/webhooks/deliveries?subscriptionId=…` and waits for `#webhook-deliveries-page`.
- The single `it` has two phases:
  1. **Dead endpoint:**
     - Create an admin subscription to the dead URL for `note.published`, publish a note, and get its delivery.
     - On the live profile, wait for the broker's first failed try. On demo, the first Replay is the first try.
     - Assert the error matches `DOWN` and the status is `pending`, both through the API and in the row (`data-status`).
     - Replay again and assert `attempt` rises by one.
  2. **Switched-off seeded subscription:**
     - Publish a note and disable the seeded subscription on its detail page.
     - Assert the log shows no Replay button.
     - Assert a direct replay call is refused with 409 `WEBHOOK_SUBSCRIPTION_DISABLED`.
     - Re-enable the subscription, Replay, and wait for a new matching request at the receiver.
     - Assert the row shows `succeeded` and no "Subscription is disabled" text.

## Relationships
- `tests/support/e2e/harness.ts`: provides `loginDevice` (used for the direct 409 check) and `webhooksReceived` (lists requests the receiver got).
- `tests/support/e2e/integrator.ts`: provides domain helpers: `seededSubscription`, `sinkEndpoint`, `publishNote`, `newDelivery`, `deliveryNow`, `eventOf` and `setEnabledOnTheDetailPage`.
- `tests/support/e2e/steps.ts`: provides `eventually` (polling) and `refusedWith` (asserts an HTTP status and error code).

## Notes
- The test branches on `liveProfile`. Live, the broker has already attempted the dead delivery and may hold a lease on the seeded one, so the test waits for `error` or `succeeded` first. This avoids a 409 lease conflict on Replay.
- The receiver is the backend's seeded `https://` subscription, so it is toggled through its own edit form rather than a new subscription.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again to reset state.
- In demo, ECONNREFUSED is expected because a single-process run hosts no receiver.
- The sinks that answer `dead` paths with 503 are `scripts/e2e/webhook-sink.ts` (demo) and the backend's `docker/webhook-tester-tls.Caddyfile` (live), per the file's comments.
- Besides the imported helpers, the test uses custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.apiAs`, `cy.step`, `cy.env`) that are not defined in this file.
