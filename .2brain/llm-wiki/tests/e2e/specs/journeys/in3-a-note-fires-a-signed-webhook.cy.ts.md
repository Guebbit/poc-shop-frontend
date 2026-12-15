---
source: tests/e2e/specs/journeys/in3-a-note-fires-a-signed-webhook.cy.ts
source_sha256: cae415321ccfe2aa6ab10549e44a6d36f439d59217e6b1c4ed88b355a29eaabf
context_sha256: 09131c4f1844085e5a58e0edbee06fd4995cdd4dcff3f7ba63cea72955c3bfdc
generated_at: 2026-12-14T14:08:07.059910+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/in3-a-note-fires-a-signed-webhook.cy.ts

## Purpose
Cypress end-to-end journey "IN3" (requires modules `account`, `notes`, `webhooks`). An admin publishes a note. The shop's receiver gets a `note.published` webhook whose signature verifies under the subscription's secret. The journey then rotates that secret and checks that the next delivery verifies under both the old and new secrets. After the old secret is removed, only the new one verifies. The delivery log row also links to the note.

## Key elements
- `rowOf(deliveryId)`: finds the delivery-log row whose Replay button's `aria-label` contains the delivery id.
- Single `it` (delivers the note, signed, and keeps verifying through a rotation). Steps, in order:
  1. Restore state and fetch the backend's seeded subscription with `seededSubscription()`. Clear captured webhooks with `forgetWebhooks()`.
  2. Publish a note with a timestamped title (`publishNote`), then wait for its delivery with `newDelivery`. Assert `eventType` is `note.published`, log in as admin, and open `/en/webhooks/deliveries?subscriptionId=…`.
  3. Branch on the `liveProfile` env value:
     - Live: poll with `eventually` until the delivery status is `succeeded`.
     - Demo: assert the row is `pending`, run the `sweep-webhook-retries` job with `cy.runJob`, reload, and assert `succeeded`.
  4. Click the row's subject link and assert `#note-target` contains the title. Go back and assert `#webhook-deliveries-page`.
  5. `aboutThisNote()` filters the receiver's captured requests by `noteId`. Assert exactly one delivery, type `note.published`, `webhook-id` header equal to `delivery.eventId`, and a valid signature under `DEMO_WEBHOOK_SECRET`.
  6. Rotate: `POST /webhooks/subscriptions/:id/secrets` as admin returns `newSecret`, which must match `^whsec_`. Replay the delivery and assert the latest request verifies under both secrets.
  7. Delete the original secret (`subscription.secretIds[0]`) and replay again. The latest request must fail under the old secret and verify under the new one.

## Relationships
- `scripts/e2e/webhook-demo-secret.ts`: supplies `DEMO_WEBHOOK_SECRET`, the seeded subscription's fixed secret, which is the first secret the signature is checked under.
- `tests/support/e2e/harness.ts`: `webhooksReceived(url)` reads what the receiver captured, and `forgetWebhooks()` clears it.
- `tests/support/e2e/integrator.ts`: provides the domain helpers `seededSubscription`, `publishNote`, `newDelivery`, `deliveriesOf`, `eventOf`, `latestOf` and `expectVerifiesUnder`.
- `tests/support/e2e/steps.ts`: provides `eventually`, which polls until a predicate holds.

## Notes
- Live profile: the broker delivers immediately to a real `webhook-tester`. The journey only reads the result. The tester may hold older sessions' requests, which is why captured requests are filtered by `noteId`.
- Demo profile: there is no broker, so the delivery stays `pending` until the retry sweep sends it. The listener is hosted by Cypress.
- A replay signs with the secret ring as it stands at replay time. This is why the rotation steps need no second note.
- The receiver is an ordinary `https://` subscription seeded by the backend. The shop's own trigger, an order, is covered by IN3b, not this file.
