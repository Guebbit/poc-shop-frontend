---
source: src/modules/payments/tests/payment-webhook.spec.ts
source_sha256: 8688665143f727f23c99b697f47804992ce38f3956bd1e0b5e5c40a072b5f1b4
context_sha256: 917dcc1accdbd6508505ef4ba5c0e29d85cf09074a2613022b2a02a5c0fa727d
generated_at: 2026-12-14T12:16:00.936077+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payment-webhook.spec.ts

## Purpose
Vitest spec for the payment-webhook test helpers in `./node/payment-webhook`. It checks that signing produces the `t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<body>">` header the backend verifies, and that the helper that posts a signed delivery sends and signs the right bytes.

## Key elements
- **`describe('signPaymentWebhook')`**
  - Recomputes the expected signature with `node:crypto` `createHmac('sha256', ...)` and compares it to the output, which is formatted as `t=<timestamp>,v1=<hex>`.
  - Checks that changing the body, the timestamp or the secret each changes the signature.
- **`stubFetch(status)`** is a local helper. It replaces the global `fetch` via `vi.stubGlobal` with a stub that records each `{ url, init }` and resolves to a `Response` with the given status. It returns the array of recorded calls.
- **`describe('postPaymentWebhook')`**
  - Posts to `<apiUrl>/payments/webhook/fake`, with `apiUrl` set to `http://api.test` in the tests.
  - The body is the JSON of the event. The `payment-signature` header equals `signPaymentWebhook(body, timestamp, secret)` over the exact string sent.
  - Uses `DEMO_PAYMENT_WEBHOOK_SECRET` by default.
  - The `E2E_PAYMENT_WEBHOOK_SECRET` environment variable (set with `vi.stubEnv`) takes precedence over the demo secret.
  - A non-2xx response (400) is returned as the status number. It does not throw.

## Relationships
- Imports `DEMO_PAYMENT_WEBHOOK_SECRET`, `postPaymentWebhook` and `signPaymentWebhook` from `src/modules/payments/tests/node/payment-webhook.ts`, the only module under test.
- `fetch` is stubbed, so no network or backend is involved.

## Notes
- Each test expects `signPaymentWebhook` to be called with the same body string that was sent. This guards against signing a different serialization from the one transmitted.
- `postPaymentWebhook` accepts an optional `timestamp`. The last test omits it, so the helper presumably supplies a default. The spec doesn't show how.
- The spec has no `afterEach` that restores globals or env stubs. Whether stubs are reset depends on the Vitest config, which isn't visible here.
