---
source: tests/unit/scripts/e2e/webhook-tester.spec.ts
source_sha256: 98da67f33f043397d96a3af6206b9088725a9074124d02b46ae544edbbbac1fd
context_sha256: 20dd705adbbc1308202ddd084ea276747c1297cb1be9746dada0dc0562e8f1b2
generated_at: 2026-12-14T15:02:00.552773+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/webhook-tester.spec.ts

## Purpose
Unit spec for `readWebhookTester`, which reads the webhook tester's captured requests back in the sink's shape. It runs against a real HTTPS listener on loopback, using the committed test TLS leaf, so the reader is exercised over actual TLS while trusting only the test CA.

## Key elements
- `beforeEach` hook: adds an MSW handler that passes through only `https://127.0.0.1:<port>/` requests. The shared MSW server would otherwise refuse them.
- `fakeTester(status, body)`: starts an `https` server on `127.0.0.1` with an ephemeral port, using `WEBHOOK_SINK_TLS.cert` and `.key`. It answers every request with the given status and JSON body, and echoes the requested URL in an `X-Asked` response header. It resolves to the server's origin.
- `afterEach` hook: closes the fake server if one is running, then clears it.
- `describe('readWebhookTester')` cases:
  - Given `${origin}/session-1`, the reader returns requests oldest first (ordered by `captured_at_unix_milli`). Header names are lower-cased (`webhook-id`), the body is decoded from `request_payload_base64`, and the first entry matches `{ path: '/session-1', body: '{"n":1}' }`.
  - A 404 answer is read as an empty list (a session the tester hasn't created yet).
  - Any answer other than 200 or 404 (500 in the test) is rejected. The error message matches `answered 500 for .*/api/session/broken/requests`, so it names the address asked.

## Relationships
- `scripts/e2e/webhook-tester.ts`: the module under test; supplies `readWebhookTester`.
- `scripts/e2e/webhook-tls.ts`: supplies `WEBHOOK_SINK_TLS` (cert and key) for the fake listener.
- `tests/support/unit/msw-server.ts`: the shared MSW `server`. This spec adds a scoped passthrough handler to it.

## Notes
- The passthrough is limited to the `https://127.0.0.1:<port>/` shape. The comment says a global loopback exemption would hide stray calls.
- The spec asserts the API path `/api/session/<segment>/requests` only through the error message. The `X-Asked` header is set by the fake server but is not read by any assertion in this file.
