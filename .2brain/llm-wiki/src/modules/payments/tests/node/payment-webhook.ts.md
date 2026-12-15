---
source: src/modules/payments/tests/node/payment-webhook.ts
source_sha256: 0d7ed13a90db735d5701a43575e900aa617550a2b76d63e4275cd38690fb4138
context_sha256: 58d7d0ae9d3487b11c5fa9456566bfd279676e523a0c56168467d696188584e9
generated_at: 2026-12-14T12:14:34.235166+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/node/payment-webhook.ts

## Purpose
Signs and POSTs a payment-provider webhook to the backend's `POST /payments/webhook/fake`, the way the provider would. The endpoint authenticates by an HMAC over the raw body. Specs that need to simulate provider behaviour (a duplicate event id, a stale signature) therefore have to sign the request themselves. The file has no Cypress dependency and sits outside `tests/e2e/`, so the unit suite can test it directly.

## Key elements
- `DEMO_PAYMENT_WEBHOOK_SECRET` – the demo backend's default signing secret (`'demo-payment-webhook-secret'`).
- `PaymentWebhookDispute` – the provider's dispute report. Fields include `disputeRef`, `kind` (`inquiry` | `chargeback`), `status`, `reason`, `amount` (decimal string), `currency`, `fundsWithdrawn` and `observedAt`. `evidenceDueBy` and `dashboardUrl` are optional.
- `PaymentWebhookEvent` – the thin provider event: `id`, plus optional `providerRef`, `refundRef` and `dispute`. An event with no `providerRef` is one the API ignores.
- `PaymentWebhookRequest` – the input to `postPaymentWebhook`: `apiUrl`, `event`, and optional `timestamp` and `secret`.
- `signPaymentWebhook(body, timestamp, secret)` – returns the `payment-signature` header value, `t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<body>">`.
- `postPaymentWebhook({ apiUrl, event, timestamp?, secret? })` – serialises the event once, signs those exact bytes, and POSTs to `${apiUrl}/payments/webhook/fake`. It resolves to the HTTP status code.

## Relationships
- `src/modules/payments/tests/e2e/tasks.ts` registers the Cypress task that wraps this module, so Cypress specs can call it from the Node side.
- `src/modules/payments/tests/payment-webhook.spec.ts` is the unit spec that pins this module's behaviour.
- `tests/e2e/specs/journeys/op41-a-buyer-disputes-the-payment.cy.ts` is a journey that involves a dispute. It is presumably a consumer of the webhook via the task.
- `src/modules/payments/tests/e2e/harness.ts` sits alongside it in the e2e test support.

## Notes
- The signature format and the default secret mirror the paired backend (its webhook-signature module and its demo server's `NODE_PAYMENT_WEBHOOK_SECRET`). Both live outside this repo's graph.
- The body is serialised once and the same string is both signed and sent. Re-serialising would change the bytes and break the signature.
- The secret resolves in this order: the `secret` argument, then `E2E_PAYMENT_WEBHOOK_SECRET`, then the demo secret.
- `timestamp` defaults to the current time in unix seconds. Passing an old value tests that a stale delivery is refused.
- A refusal such as a 400 is returned as a status, not thrown. Network failures from `fetch` still reject.
- The event carries no outcome. The server asks the provider what became of the intent. The `dispute` field is the one piece of state a delivery carries beyond a pointer.
- The backend applies a dispute report only if its `observedAt` is newer than the one it already holds.
