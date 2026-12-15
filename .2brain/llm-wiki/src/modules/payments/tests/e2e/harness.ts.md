---
source: src/modules/payments/tests/e2e/harness.ts
source_sha256: 44d39699c47d9b52be378e0065d3b8aa4efa0ca284f7a5acb08f72f49d8c92d4
context_sha256: 11b862ea8be35e8dafd026668cc17416a4e6d79bb833f7fec475ed62ac9271c5
generated_at: 2026-12-14T12:13:39.029446+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/e2e/harness.ts

## Purpose
Typed Cypress helpers ("doors") onto the payments module's e2e test levers. They let specs send a signed payment-provider webhook and force the demo backend's refunds to fail, so specs don't deal with signing or raw endpoints.

## Key elements
- `postPaymentWebhook(event, timestamp?)`: reads `apiUrl` from Cypress env and runs the `postPaymentWebhook` Cypress task. The task signs the event and posts it to `/payments/webhook/fake`. It yields the HTTP status the backend answered. The backend deduplicates on `event.id`. A deliberately old `timestamp` (unix seconds) is used to show that a stale delivery is refused.
- `failRefundsOf(orderId, reason)`: sends `POST {apiUrl}/__test/payments/refund-failure` with `{ orderId, reason }` using `cy.request`. This makes every refund of that order's payment refuse with a provider reason code such as `insufficient_funds` or `declined`. Passing `null` lets refunds through again. It asserts the response status is `204` and yields it. Demo backend only.
- Type re-exports: `PaymentWebhookEvent` and `PaymentWebhookDispute`, re-exported from `../node/payment-webhook`.

## Relationships
- `src/modules/payments/tests/node/payment-webhook.ts`: the source of the event types. The `postPaymentWebhook` Cypress task is the signing and posting side, and this file calls it by name. The task registration is not visible here.
- `tests/e2e/specs/harness.shop.cy.ts` and the `journeys/op31-…`, `op41-…` and `op43-…` specs: Cypress specs in the dependency graph, expected to use these helpers. Their contents are not shown here. The journey names (refund refused by the provider, buyer disputes the payment, proof of sending opens the refund) match the two levers.

## Notes
- This file runs in the browser-side Cypress context. Signing happens in the Node task, not here.
- `failRefundsOf` talks to a `/__test/` endpoint that exists only on the demo backend.
