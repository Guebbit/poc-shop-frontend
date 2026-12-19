---
source: tests/unit/infrastructure/http/idempotency.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:46:33.735793+00:00
=======
generated_at: 2026-12-19T06:38:06.972063+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/idempotency.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for the idempotency-key helpers in `src/infrastructure/http/idempotency.ts`. They pin down the helper's central decision: when a key is kept across a retry and when a fresh one is minted. Keeping a key too long risks duplicate charges, signups or sends. Minting too eagerly risks the server rejecting a retry as a reused key on a different body.

## Key elements
- **`keyOf(config)`**: reads the `IDEMPOTENCY_KEY_HEADER` value from a config returned by `withKey`. It uses `!` because `headers` is optional on `AxiosRequestConfig` but always set by `withKey`.
- **Failure fixtures**:
  - `TRANSPORT_FAILURE`: `{ status: 0 }`.
  - `SERVER_FAILURE`: 503.
  - `IN_FLIGHT`: 409 with code `IDEMPOTENCY_IN_FLIGHT`.
  - `OUTCOME_UNKNOWN`: 409 with code `IDEMPOTENCY_OUTCOME_UNKNOWN`.
  - `CLIENT_FAILURE`: 422.
- **`describe('useIdempotencyKey')`**:
  - A key is minted immediately, before any call.
  - `withKey` preserves other per-call options (`onUploadProgress`, custom headers) alongside the key header.
  - The **same** key is reused after `settle(...)` with a transport failure or `IN_FLIGHT`.
  - A **fresh** key is minted after a 5xx, a non-in-flight 409 (`OUTCOME_UNKNOWN`), a success (`settle()` with no argument) or a definitive 4xx.
- **`describe('useIdempotencyKeys')`**:
  - `forSubject(id)` returns the same keeper for the same subject.
  - Keepers for different subjects hold separate keys. A transport failure on `order-1` keeps its key, and `order-2` gets a different one.
- **`describe('sendKeyed')`**:
  - It passes the keeper's key to the call and mints a fresh key after each answer.
  - After a transport failure it resends the same key and rethrows the original rejection object.

## Relationships
The file imports `IDEMPOTENCY_KEY_HEADER`, `sendKeyed`, `useIdempotencyKey` and `useIdempotencyKeys` from the module under test, `src/infrastructure/http/idempotency.ts`, via the `@/infrastructure/http/idempotency.ts` alias. It also uses the `AxiosRequestConfig` type from `axios`. The dependency graph lists no neighbors for this file.

## Notes
- Rejections are plain `{ status, errors? }` objects, not `Error` instances. The `sendKeyed` test disables `prefer-promise-reject-errors` for this reason; the comment says this is the shape `keepsIdempotencyKey` reads.
- The in-flight 409 keeps its key, but the `OUTCOME_UNKNOWN` 409 does not. The contract says to send a new key in that case, because the API replays its stored answer for the old key.
- A 5xx also gets a fresh key, since the API stores and replays provider 5xx responses for the same key.
>>>>>>> core
