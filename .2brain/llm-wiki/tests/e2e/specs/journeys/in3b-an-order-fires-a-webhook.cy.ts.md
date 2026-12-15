---
source: tests/e2e/specs/journeys/in3b-an-order-fires-a-webhook.cy.ts
source_sha256: b67d225487f86455f5db48e0376479dd7fa04bb0c02b0b623aa6302adff9ac9a
context_sha256: 09131c4f1844085e5a58e0edbee06fd4995cdd4dcff3f7ba63cea72955c3bfdc
generated_at: 2026-12-14T14:08:14.961727+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/in3b-an-order-fires-a-webhook.cy.ts

## Purpose
Cypress end-to-end journey "IN3b · An order fires a webhook". A customer buys something through the storefront, and the shop's webhook receiver is told about the order in a payload that names it, signed so the subscription's secret verifies it. It is the shop's half of IN3 (the signing, rotation and replay story lives in IN3). It runs under two profiles: **live** delivers immediately to a real `webhook-tester`, while **demo** waits for the retry sweep. The file requires the modules `account, cart, orders, products, webhooks`.

## Key elements
- `rowOf(deliveryId)`: finds the delivery-log row whose Replay button's `aria-label` contains the delivery id, via `[data-test=webhook-delivery-replay]` then `.closest('[data-test=webhook-delivery-row]')`.
- `describe('IN3b · An order fires a webhook')`: its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Single test, `delivers the order to the receiver, signed`:
  1. Gets the seeded subscription and clears received webhooks with `forgetWebhooks()`.
  2. Logs in as `user`, adds `product.rich` to the cart from the storefront, and checks out with `pickup`. It then waits for `#order-target` and reads the order id from the location.
  3. Uses `newDelivery(subscription.id, orderId)` to get the delivery, and asserts its `eventType` is `order.created`.
  4. Switches to `admin`, opens `/en/webhooks/deliveries?subscriptionId=...`, and checks that the row's event cell reads `order.created`.
  5. Branches on `liveProfile` from `cy.env`:
     - Live: polls `deliveriesOf` with `eventually` until the delivery's status is `succeeded`.
     - Demo: runs the job `sweep-webhook-retries`, reloads, and asserts the row's `data-status` is `succeeded`.
  6. Polls `webhooksReceived(subscription.url)` filtered to this order's `data.orderId`. It then asserts exactly one delivery, with `type` `order.created` and a `webhook-id` header equal to `delivery.eventId`. Finally `expectVerifiesUnder` checks the signature against `DEMO_WEBHOOK_SECRET`.

## Relationships
- `scripts/e2e/webhook-demo-secret.ts`: provides `DEMO_WEBHOOK_SECRET`, the secret the signature must verify under.
- `tests/support/e2e/harness.ts`: provides `forgetWebhooks` and `webhooksReceived`, which clear and read the requests captured by the receiver.
- `tests/support/e2e/integrator.ts`: provides `seededSubscription`, `newDelivery`, `deliveriesOf`, `eventOf` and `expectVerifiesUnder`, the webhook subscription, delivery and signature helpers.
- `tests/support/e2e/steps.ts`: provides `addToCartFromStorefront`, `eventually` (polling) and `idFromLocation`.

## Notes
- The delivery log row is about the **order**: an order event is ordered by its order, so that is the record the row opens.
- A live tester keeps requests from older sessions, so received requests are filtered by `orderId` before asserting a single delivery.
- Custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.switchUser`, `cy.step`, `cy.goToCart`, `cy.checkoutWith`, `cy.runJob`) are used but defined elsewhere.
