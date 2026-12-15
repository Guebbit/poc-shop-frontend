---
source: tests/unit/infrastructure/http/idempotency.spec.ts
generated_at: 2026-12-14T14:46:33.735793+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/idempotency.spec.ts

## Purpose
Vitest unit tests for the idempotency-key helpers in `src/infrastructure/http/idempotency.ts`. They verify the header that gets attached to requests and the central decision of when a key is reused across a retry versus replaced with a fresh one. Reusing too long risks duplicate charges, signups or sends. Minting too eagerly risks the server rejecting the retry as a reused key on a different body.

## Key elements
- **`keyOf(config)`**: test helper that reads the `IDEMPOTENCY_KEY_HEADER` value from a config. It uses `!` because `withKey` always sets `headers`.
- **Error fixtures**: plain `{ status, errors? }` objects, one per failure class:
  - `TRANSPORT_FAILURE` (status 0)
  - `SERVER_FAILURE` (503)
  - `IN_FLIGHT` (409 with `IDEMPOTENCY_IN_FLIGHT`)
  - `OUTCOME_UNKNOWN` (409 with `IDEMPOTENCY_OUTCOME_UNKNOWN`)
  - `CLIENT_FAILURE` (422)
- **`describe('useIdempotencyKey')`** checks that:
  - A key is minted immediately.
  - `withKey` preserves other per-call options (`onUploadProgress`, custom headers).
  - The **same** key is kept after `settle()` with a transport failure or `IN_FLIGHT`.
  - A **fresh** key is minted after a 5xx, a non-in-flight 409 (`OUTCOME_UNKNOWN`), a success (`settle()` with no argument), or a definitive 4xx.
- **`describe('useIdempotencyKeys')`** checks that `forSubject(id)` returns the same keeper for the same subject, and that different subjects keep independent keys.
- **`describe('sendKeyed')`** checks that:
  - The call receives the key, and a fresh key is minted after a successful answer.
  - After a transport failure the same key is resent and the rejection is rethrown unchanged.

## Relationships
The file imports `IDEMPOTENCY_KEY_HEADER`, `sendKeyed`, `useIdempotencyKey` and `useIdempotencyKeys` from `@/infrastructure/http/idempotency.ts` (the module under test). It also uses the `AxiosRequestConfig` type from `axios`. No graph neighbors are listed.

## Notes
- Only a transport failure and the API's `IDEMPOTENCY_IN_FLIGHT` 409 keep the key. Every other outcome rotates it.
- The `OUTCOME_UNKNOWN` fixture's comment says the API contract requires a NEW key in that case.
- A 5xx rotates the key because, per the fixture comments, the API stores and replays that answer for the same key.
- The rejection in the `sendKeyed` test is a plain `{ status }` object, not an `Error`. An ESLint `prefer-promise-reject-errors` disable comment explains this: the toolkit rejects with that shape, which `keepsIdempotencyKey` reads.
