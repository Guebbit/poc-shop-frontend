---
source: tests/unit/infrastructure/http/idempotency.spec.ts
generated_at: 2026-12-19T12:20:01.943425+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/idempotency.spec.ts

## Purpose
Vitest unit tests for the idempotency-key helpers in `src/infrastructure/http/idempotency.ts`. They pin down the attached header and the key lifecycle: when a key is kept across a retry and when a fresh one is minted. A wrong answer either duplicates a charge, signup or send (key kept too long) or gets the retry rejected as a reused key on a different body (key minted too eagerly).

## Key elements
- **`keyOf(config)`**: test helper that reads the `IDEMPOTENCY_KEY_HEADER` value from a config's headers. It uses `!` because `withKey` always sets `headers`.
- **Failure fixtures**:
  - `TRANSPORT_FAILURE` (`status: 0`)
  - `SERVER_FAILURE` (503)
  - `IN_FLIGHT` (409 with `IDEMPOTENCY_IN_FLIGHT`)
  - `OUTCOME_UNKNOWN` (409 with `IDEMPOTENCY_OUTCOME_UNKNOWN`)
  - `CLIENT_FAILURE` (422)
- **`describe('useIdempotencyKey')`**:
  - A key is minted immediately, before any call.
  - `withKey` preserves other per-call options (`onUploadProgress`, custom headers) alongside the header.
  - After `settle(...)`, the same key is reused for a transport failure and for `IDEMPOTENCY_IN_FLIGHT`.
  - A fresh key is minted after a 5xx, after a 409 that isn't IN_FLIGHT, after success (`settle()` with no argument), and after a definitive 4xx.
- **`describe('useIdempotencyKeys')`**: `forSubject(id)` returns the same keeper for the same subject. Subjects are isolated: a retained key for `order-1` doesn't leak into `order-2`.
- **`describe('sendKeyed')`**:
  - It passes the call a keyed options object and mints a fresh key after a successful answer.
  - After a transport failure it rethrows the original rejection value (`rejects.toBe`) and reuses the same key on the next send.

## Relationships
It imports `IDEMPOTENCY_KEY_HEADER`, `sendKeyed`, `useIdempotencyKey` and `useIdempotencyKeys` from the module under test, `src/infrastructure/http/idempotency.ts`, which is not among the listed graph neighbors. It uses the `AxiosRequestConfig` type from `axios`. The graph lists no other neighbors.

## Notes
- The 409 cases are deliberately split. `IN_FLIGHT` keeps the key. Any other 409 (e.g. `OUTCOME_UNKNOWN`) gets a new key, per the API contract described in the test comments.
- A 5xx and a definitive 4xx both mint a new key, because the API stores and replays those answers for the same key.
- Failures are plain `{ status, errors? }` objects, not `Error` instances. This matches the shape the toolkit rejects with, which is why an ESLint `prefer-promise-reject-errors` suppression appears in the `sendKeyed` test.
