---
source: scripts/e2e/webhook-sink.ts
source_sha256: 4df6477d9cf801c56c53641c93b36403b46b8c14df2a5feba5cbaf0d9c71b85a
context_sha256: 283c58bc32665f475c36fccef526d714b29e4f6af8987715ccb88c23168b6713
generated_at: 2026-12-19T10:52:52.328642+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/webhook-sink.ts

## Purpose
An HTTPS webhook receiver hosted by the Cypress node process for the demo profile. The demo backend has no message broker, so nothing delivers webhooks automatically. An admin can replay a delivery, though, and that POSTs synchronously to the subscription's URL. The seeded subscription points at `NODE_WEBHOOK_DEMO_SINK_URL`, and this sink is the listener behind that URL. Specs can read what arrived and check its signature. It is used instead of a real `webhook-tester` because the demo profile runs without Docker. The file has no Cypress dependency, so the unit suite can test it.

## Key elements
- `sinkUrlForPort(port)` returns `https://127.0.0.1:<port>`, the value for the backend's `NODE_WEBHOOK_DEMO_SINK_URL`. It uses the literal IP, not `localhost`, because the SSRF guard's DNS lookup skips `/etc/hosts`.
- `DEMO_WEBHOOK_SECRET` is re-exported from `scripts/e2e/webhook-demo-secret.ts`.
- `SinkRequest` is the record of one received request: `path`, lower-cased `headers`, raw `body`, and `signatureValid`.
- `WebhookSink` is the handle for a running sink:
  - `port`
  - `requests()`
  - `clear()`
  - `close()`
- `verifiesStandardWebhook({id, timestamp, signature}, body, secret)` verifies a Standard Webhooks signature:
  - It computes HMAC-SHA256 over `<id>.<timestamp>.<body>`, keyed with the base64-decoded `whsec_` secret.
  - The signature header may hold several space-separated `v1,<base64>` entries, and any one match is enough.
  - It compares with `timingSafeEqual` after a length check.
  - It returns `false` if any header is missing.
- `startWebhookSink(port)` starts an HTTPS server on `127.0.0.1`. Port 0 lets the OS pick a port. It resolves to a `WebhookSink`.
  - It records every request and verifies its signature against `DEMO_WEBHOOK_SECRET`.
  - It answers 200 with `{}`, or 503 if the URL contains `dead`.

## Relationships
- `scripts/e2e/webhook-tls.ts` supplies `WEBHOOK_SINK_TLS` (cert and key), the test leaf the server presents. The demo backend's development doubles trust its CA.
- `scripts/e2e/webhook-demo-secret.ts` supplies `DEMO_WEBHOOK_SECRET`, the seeded subscription's signing secret.
- `cypress.config.ts` holds the task wiring that exposes the sink to specs.
- The demo backend seeds the subscription whose URL points at this sink. The SSRF guard exempts that host in development.
- `tests/unit/scripts/e2e/webhook-sink.spec.ts` is the unit test for this file.
- The other neighbors (`scripts/demo/run-backend.ts`, `scripts/e2e/run-shards.ts`, `scripts/e2e/webhook-tester.ts`, `scripts/lighthouse/evaluate.ts`, `tests/support/e2e/harness.ts`) are related through the dependency graph. This file's content does not show how they interact with it.

## Notes
- There is one listener per Cypress process. Its port must be the one its backend was told about.
- The sink binds to loopback only.
- `startWebhookSink` rejects if the port is taken, for example by an earlier run still holding it.
- Signature verification has no timestamp window. Replaying an old delivery is what the admin UI offers.
- The `dead` check is a substring match on the request URL. It simulates a down receiver so the retry journeys see a failed delivery.
- `requests()` returns a copy of the list, oldest first.
