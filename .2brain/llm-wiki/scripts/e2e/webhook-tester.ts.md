---
source: scripts/e2e/webhook-tester.ts
source_sha256: 6a745648ec66d15b7761f02a33ddb21b2c190053bcda9a4e9071ea4312c567bd
context_sha256: daf16e4d03d75dca717d640a076fb0a5b9da5fd23b330c39d77853a161535493
generated_at: 2026-12-14T09:39:52.435329+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/webhook-tester.ts

## Purpose
Reads what a `webhook-tester` session has captured, for the live E2E profile. The live profile runs the real `tarampampam/webhook-tester` container behind a TLS proxy, and the backend's seeded subscription points at one of its sessions. This file converts the tester's HTTP API output into the same shape the demo profile's sink (`scripts/e2e/webhook-sink.ts`) answers in, so journeys can read both receivers the same way. It has no Cypress dependency, so the unit suite can test it.

## Key elements
- `ReceivedWebhook` (type): one captured request, defined as `SinkRequest` without `signatureValid`.
- `TesterRequest` (internal interface): the part of the tester's `GET /api/session/<id>/requests` response that this file uses. The fields are `headers`, `request_payload_base64`, `url` and `captured_at_unix_milli`.
- `getFromTester(url)` (internal): an HTTPS GET that trusts only the demo CA. It resolves to `{ status, body }`.
- `sessionRequestsUrl(subscriptionUrl)` (internal): takes the origin and the last non-empty path segment as the session id. It returns the API URL (`<origin>/api/session/<id>/requests`) and the original `path`.
- `readWebhookTester(subscriptionUrl)` (exported): returns every captured request for the session, oldest first. Header names are lower-cased, and the base64 payload is decoded to a UTF-8 `body`. Each result has the shape `{ path, headers, body }`.

## Relationships
- `scripts/e2e/webhook-sink.ts`: supplies the `SinkRequest` type that `ReceivedWebhook` is derived from.
- `scripts/e2e/webhook-tls.ts`: supplies the demo CA (via `WEBHOOK_SINK_TLS`) used for the TLS connection to the tester's proxy.
- `cypress.config.ts`: the Cypress task wiring for this function lives there, according to the file header.
- `tests/unit/scripts/e2e/webhook-tester.spec.ts`: the unit suite that tests this module.

## Notes
- A 404 from the tester returns `[]`. The tester only creates a session when the first webhook arrives (`AUTO_CREATE_SESSIONS`), so a 404 means nothing has been captured yet.
- Any status other than 200 or 404 throws an `Error`. Connection failures reject the promise.
- The code sorts by `captured_at_unix_milli` itself, so it does not depend on the order the tester returns.
- It uses `node:https` instead of `fetch` because Cypress's Node process has no trusted extra CA and `fetch` cannot take a per-call `ca`.
- The `ca` option replaces the default root certificates, so only certificates chaining to the demo CA are accepted.
- The `url` field of `TesterRequest` is declared but not used; `path` comes from the subscription URL instead.
