---
source: src/infrastructure/http/idempotency.ts
generated_at: 2026-12-19T11:01:57.137323+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/idempotency.ts

## Purpose
Manages one reusable `Idempotency-Key` per user intent for guarded write requests. A UUID is minted up front and reused only while the first attempt may still be running or never arrived (lost connection, or `409 IDEMPOTENCY_IN_FLIGHT`). After any answer, including a 5xx, a fresh key is minted. The API stores and replays every answer for a given key, so resending a key after a fault would replay that fault. It follows the same header-merge shape as `withAntibotToken` (`src/infrastructure/http/antibot.ts`).

## Key elements
- `IDEMPOTENCY_KEY_HEADER`: the header name, `'Idempotency-Key'`, which the backend's `idempotency` middleware reads.
- `IdempotencyKeyKeeper` (interface): holds one intent's key.
  - `withKey(options?)` returns a shallow copy of the axios config with the current key added to `headers`. Headers the caller already set, such as an antibot token, are kept.
  - `settle(error?)` mints a fresh key on success (no error) or when `keepsIdempotencyKey(error)` is false. Otherwise it keeps the key.
- `useIdempotencyKey()`: creates a keeper with a key minted immediately via `crypto.randomUUID()`, stored in a Vue `ref`. Create one per distinct user intent, and hold it for as long as retries of that intent should share a key.
- `IdempotencyKeysBySubject` / `useIdempotencyKeys()`: a lookup, `forSubject(subject)`, that lazily creates and caches one keeper per subject string. It is meant for an operation applied to many records.
- `sendKeyed(keeper, call, options?)`: calls `call(keeper.withKey(options))`, then settles the keeper (`settle()` on success, `settle(error)` on failure). It returns the call's own result and rethrows the original error.

## Relationships
- Imports `keepsIdempotencyKey` from the errors utilities (`errors.ts` under `infrastructure/utils`) to decide whether a failed attempt keeps its key.
- Uses the `AxiosRequestConfig` type from axios and `ref` from Vue.
- Its header merge mirrors `withAntibotToken` and the `orvalMutator`'s header merging.
- `src/infrastructure/utils/logger.ts` is listed as a graph neighbor, but this file has no visible interaction with it.

## Notes
- Use one keeper per intent. For an operation on many records, use `useIdempotencyKeys().forSubject(...)`. A single shared keeper could carry record A's kept key into a call about record B, and the API refuses a reused key on a different request.
- `sendKeyed` is for writes that only need "send, then settle". A write that re-reads after a failure should settle its own keeper instead.
- An `eslint-disable` on the header spread is deliberate: spreading `AxiosHeaders` copies its own enumerable entries, the same way `orvalMutator` does.
- The module's doc comment points to a backend idempotency design document for the reasoning behind this behavior.
