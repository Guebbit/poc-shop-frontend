---
source: tests/support/e2e/integrator.ts
source_sha256: 5791f7287159fbdb16c7f9d372eedbf3b303872e94588ad125f4901dc950514a
context_sha256: 1e474a3a6dd5c7d619cf3471d404697056ce37fe7b17f14cafcca88f7612ed49
generated_at: 2026-12-14T14:27:19.045757+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/integrator.ts

## Purpose
Shared step helpers for the integrator Cypress journeys (IN1–IN8b). They cover finding the seeded webhook receiver, publishing a note to trigger an event, and reading the delivery log, subscription state and captured receiver requests back as data. They are plain functions over `cy`, like `steps.ts`, but kept separate because they use the webhooks module's own vocabulary.

## Key elements
- **Types**: `SubscriptionRow` and `DeliveryRow` are structural copies of the `WebhookSubscription` and `WebhookDelivery` fields the journeys read. `contracts/` is not in this project. `SubscriptionState` is the subscription's id, url, enabled flag, failure count and `disabledAt`.
- **`seededSubscription()`**: lists subscriptions as `admin` and finds the demo receiver by its seeded description (`'Demo sink (webhook-tester)'`). It asserts there is exactly one.
- **`sinkEndpoint(path)`**: builds a URL on the seeded receiver's origin, the one origin the SSRF guard exempts. The path must not contain `dead`, which the sink answers with a 503.
- **`setEnabledOnTheDetailPage(id, url, enabled)`**: drives the subscription detail page UI. Disabling goes through a confirm dialog and enabling does not. Each waits for its notice.
- **`publishNote(title?)`**: creates and publishes a note as admin and yields its id. This emits `note.published`. Titles are made unique with a counter.
- **`publishNotes(subscriptionId, count)`**: publishes `count` notes and waits for that many new delivery rows. It yields the new row ids.
- **`deliveriesOf`, `newDelivery`, `deliveryNow`**: read the admin delivery log (`pageSize=100`). `newDelivery` polls with `eventually` until a row with the given `subjectId` appears. `deliveryNow` re-reads one row by id.
- **`stateOf(subscriptionId)`**: finds the subscription in the admin list, since there is no read by id.
- **`receivedAtLeast(receiverUrl, count)`**: waits until the receiver has captured at least `count` webhooks.
- **`eventOf`, `latestOf`**: `eventOf` parses a captured body into `{type, data}`. `latestOf` takes the newest captured webhook and throws if there are none.
- **`expectVerifiesUnder(received, secrets)`**: asserts, per secret, whether the captured webhook's signature verifies. It uses `signatureVerifies` from `harness.ts`.
- **`datetimeLocalIn(ms)`**: formats a future moment as `YYYY-MM-DDTHH:mm` in the browser's local time, for `datetime-local` inputs.
- **`LADDER_MS`, `THREE_DAYS_MS`**: the retry backoff waits and the minimum failure-streak age before auto-disable (`WEBHOOK_MIN_FAILING_MS`).
- **`walkTheLadder()`**: alternates the `sweep-webhook-retries` job (`cy.runJob`) with advancing the clock (`cy.travel`) through every ladder wait.
- **`expectExhausted(...)`**: asserts the given rows ended on the last rung. The rest of its body is not shown here.

## Relationships
- Imports `eventually` from `./steps` and `signatureVerifies`, `webhooksReceived` and the `ReceivedWebhook` type from `./harness`.
- The neighbor specs are its consumers: the IN1–IN8b journeys, `at5-webhooks-filters`, `op14-audit-trail-follows-the-action`, and the webhooks module specs (`webhooks.cy.ts`, `actions.cy.ts`, `a11y.cy.ts`).
- `scripts/e2e/webhook-tester.ts` is a neighbor. The code shown here references the `webhook-tester` receiver only by name and description.

## Notes
- It deliberately never imports `scenario.ts`, because a second copy of it in a spec file goes stale (see `cy.accountOf`).
- The helpers rely on custom Cypress commands defined elsewhere (`cy.apiAs`, `cy.createNote`, `cy.runJob`, `cy.travel`).
- The seeded subscription needs the backend to have `NODE_WEBHOOK_DEMO_SINK_URL` set. The assertion message points this out.
- Webhook deliveries are written through the outbox/event pipeline, not inside the publishing request. Specs must wait for the row, and `newDelivery` matches on `subjectId` so another spec's event or a retry is never mistaken for it.
- `LADDER_MS` and the seed description mirror values in the paired backend. Changes there must be mirrored here.
