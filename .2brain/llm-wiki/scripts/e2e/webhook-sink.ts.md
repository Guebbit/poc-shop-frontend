---
source: scripts/e2e/webhook-sink.ts
generated_at: 2026-12-14T09:39:40.060279+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/webhook-sink.ts

## Purpose

An HTTPS webhook receiver hosted inside the Cypress node process for the demo profile. The demo backend has no message broker, so nothing delivers webhooks on its own. An admin can replay a delivery, though, and that POSTs synchronously to the subscription's URL. The seeded subscription points at `NODE_WEBHOOK_DEMO_SINK_URL`, and this sink is the listener behind that URL. Specs can read what arrived and check its signature. It is free of Cypress, so the unit suite can test it.

## Key elements

- `sinkUrlForPort(port)`: builds the backend's `NODE_WEBHOOK_DEMO_SINK_URL`, `https://127.0.0.1:<port>`.
- `DEMO_WEBHOOK_SECRET`: re-exported from `./webhook-demo-secret`, so sink readers can still get it from here.
- `SinkRequest`: one received request, with `path`, lower-cased `headers`, raw `body`, and `signatureValid`.
- `WebhookSink`: the handle for a running sink.
  - `port`: the port actually listened on.
  - `requests()`: copies of what arrived since the last `clear()`, oldest first.
  - `clear()`: forgets everything received.
  - `close()`: stops the server.
- `verifiesStandardWebhook({id, timestamp, signature}, body, secret)`: verifies a Standard Webhooks signature.
  - It computes HMAC-SHA256 over `<id>.<timestamp>.<body>`. The key is the base64-decoded part of the `whsec_` secret.
  - The signature header may hold several space-separated `v1,<base64>` entries, and any one matching is enough.
  - Comparison uses `timingSafeEqual`, after a length check.
- `startWebhookSink(port)`: starts an `https` server bound to `127.0.0.1`. Port 0 lets the OS pick a port.
  - It records every request, with the signature checked against `DEMO_WEBHOOK_SECRET`.
  - It answers `200` with `{}`, or `503` when the request URL contains `dead`.
  - It rejects if the listen fails, for example when the port is taken.

## Relationships

- `webhook-demo-secret.ts` supplies `DEMO_WEBHOOK_SECRET`, which signatures are verified against.
- `webhook-tls.ts` supplies `WEBHOOK_SINK_TLS` (cert and key), the test leaf certificate the sink serves. The demo backend's development doubles trust the CA that signs it. The sink does not serve the CA.
- `cypress.config.ts` is where the Cypress `cy.task` wiring for this sink lives, per the file's header comment.
- `tests/unit/scripts/e2e/webhook-sink.spec.ts` is the unit spec for this file.
- `webhook-tester.ts` is the live-profile counterpart. The header comment says the live profile has a real `webhook-tester`, while the demo profile runs without Docker.
- No interaction with the other neighbors (`run-backend.ts`, `run-shards.ts`, `harness.ts`, `evaluate.ts`) is visible in this file.

## Notes

- The URL uses the literal `127.0.0.1`, not `localhost`. The SSRF guard's DNS lookup skips `/etc/hosts`.
- The SSRF guard exempts exactly this host from its private-address check in development.
- The sink binds to loopback only.
- There is no timestamp tolerance check, because replaying an old delivery is exactly what the admin UI offers.
- Requests whose path contains `dead` get a 503, which the backend counts as a failed delivery. The retry journeys rely on this.
- Repeated headers are joined with `, `.
- There is one listener per Cypress process, on a port its backend was told about.
