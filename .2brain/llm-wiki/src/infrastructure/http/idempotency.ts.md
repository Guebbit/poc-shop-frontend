---
source: src/infrastructure/http/idempotency.ts
source_sha256: 9e86c9d716d833da3c36e04a1ee4f008a8f55ce5ff4abb2032329d301b7cf5c6
context_sha256: 881d33ffc737d6f4c1783401a2ca6352dbfc6971ad29144a26fe8764ed52b047
generated_at: 2026-12-14T09:57:53.634800+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/idempotency.ts

## Purpose
Client-side helper for sending write requests with a reusable `Idempotency-Key` header, one key per user intent. A key is kept only while the first attempt may still be running or never arrived (lost connection, or `409 IDEMPOTENCY_IN_FLIGHT`). After any answer, including a 5xx, a fresh key is minted, because the API stores every answer and replays it for the same key, so resending a key after a fault would replay the fault.

## Key elements
- `IDEMPOTENCY_KEY_HEADER`: the header name (`'Idempotency-Key'`) that the paired backend's `idempotency` middleware reads.
- `IdempotencyKeyKeeper`: interface holding one intent's key.
  - `withKey(options?)`: returns a shallow copy of the axios config with the current key merged into `headers`, keeping any headers already set (e.g. an antibot token).
  - `settle(error?)`: mints a new key on success (no error) or when `keepsIdempotencyKey(error)` is false. Otherwise it keeps the key.
- `useIdempotencyKey()`: creates a keeper with a `crypto.randomUUID()` key minted immediately, stored in a Vue `ref`. Use one per distinct intent (a signup, a payment step, a contact-form submission).
- `IdempotencyKeysBySubject` / `useIdempotencyKeys()`: a lookup with `forSubject(subject)` that lazily creates and caches one keeper per subject string. It is for operations performed on many records, so a key kept for record A is never sent on a call about record B (the API refuses that as a reused key on a different request).
- `sendKeyed(keeper, call, options?)`: runs `call(keeper.withKey(options))`, then calls `keeper.settle()` on success or `keeper.settle(error)` on failure, and rethrows the error. It returns the call's own promise result.

## Relationships
- `src/modules/cart/idempotent-calls.ts`: a neighbor in the dependency graph. This file's own code does not reference it, so it is most likely a consumer of the keeper helpers.
- `src/infrastructure/utils/logger.ts`: a graph neighbor, but this file does not import or use it.

## Notes
- Keepers are not shared automatically. Callers must hold one for as long as retries of the same intent should reuse the same key.
- `sendKeyed` is for writes that only need "send, then settle". A write that re-reads after a failure should settle its own keeper instead.
- `withKey` spreads `options.headers` as a plain object, with an ESLint suppression noting that `orvalMutator` merges headers the same way.
- The decision to keep a key after a failure is delegated to `keepsIdempotencyKey`, imported from the errors utility module.
