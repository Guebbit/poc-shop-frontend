---
source: tests/unit/scripts/e2e/webhook-sink.spec.ts
source_sha256: bb32a4d1c794ca43943f78d3e4f9060e6abc82c7d991fabe9969b1cb68526be5
context_sha256: 06afbe76a12a604066632b06ed560fe48635e13096ee12160a328d1438707011
generated_at: 2026-12-14T15:01:54.726528+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/webhook-sink.spec.ts

## Purpose
Unit tests for `scripts/e2e/webhook-sink.ts`, the HTTPS receiver that the demo profile's replayed webhook deliveries land on. They cover the Standard Webhooks signature check and the sink's recording and status behavior. The sink runs as a real listener on a real port, not a stub, so the tests exercise an actual TLS handshake.

## Key elements
- `sign(id, timestamp, body)`: local helper that produces a `v1,<base64 HMAC-SHA256>` signature over `id.timestamp.body`. The key is the base64-decoded `DEMO_WEBHOOK_SECRET` with its `whsec_` prefix removed.
- `deliver(port, body, signature, path = '/session-id')`: local helper that POSTs to the sink over `node:https`. It sends the `webhook-id`, `webhook-timestamp` and `webhook-signature` headers, trusts only `WEBHOOK_SINK_TLS.ca`, and resolves with the response status.
- `describe('verifiesStandardWebhook')`:
  - Accepts a valid signature.
  - Accepts one matching entry among several space-separated ones, as a key rotation sends.
  - Refuses a different body, id or timestamp.
  - Refuses a missing signature header, a `v2` scheme, and a short `v1,abc` signature.
- `describe('the sink URL')`: `sinkUrlForPort(3201)` returns `https://127.0.0.1:3201`, the loopback literal and not a hostname.
- `describe('startWebhookSink')`:
  - Records each request with its path, body, headers and `signatureValid` verdict (`[true, false]` for a good and a forged delivery), and `clear()` empties the record.
  - Answers 503 for paths containing `dead` and 200 otherwise.
  - Rejects when started on a port that is already taken.
  - An `afterEach` hook closes the sink.

## Relationships
- `scripts/e2e/webhook-sink.ts`: the module under test. The spec imports `DEMO_WEBHOOK_SECRET`, `sinkUrlForPort`, `startWebhookSink`, `verifiesStandardWebhook` and the `WebhookSink` type.
- `scripts/e2e/webhook-tls.ts`: supplies `WEBHOOK_SINK_TLS`. The spec uses its `ca` as the only trusted root, so a completed handshake shows the sink serves the leaf certificate that CA signed.

## Notes
- Tests start the sink with port `0`, so the OS picks a free port, and read it from `sink.port`.
- The sink's lifecycle is the `sink` variable in `describe('startWebhookSink')`, closed after each test by `afterEach`.
- `deliver` sets `ca`, which replaces the default roots, so a server using any other certificate would make the request fail.
