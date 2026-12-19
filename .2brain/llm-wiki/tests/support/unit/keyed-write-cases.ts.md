---
source: tests/support/unit/keyed-write-cases.ts
generated_at: 2026-12-19T12:12:32.097405+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/keyed-write-cases.ts

## Purpose
A shared Vitest helper that registers the standard test cases for any write sent with an `Idempotency-Key` through `sendKeyed`. Each store or feature spec supplies its own mocked `orvalMutator` and a `send` function, so every keyed write is checked against the same key-reuse rules.

## Key elements
- `keyedWriteCases(send)`: the only export. Call it inside a `describe` for the action. It registers five tests:
  - Same key is resent after a lost connection (`{ status: 0 }`), and after the API's `409` with `IDEMPOTENCY_IN_FLIGHT`. The first attempt must reject with that exact failure object.
  - A fresh key is sent after a success.
  - A fresh key is sent after a `422` or a `500`, and the first attempt must reject with that exact failure object.
- `attempt(send, fail?)`: calls `send` once. If `fail` is given, it queues `orvalMutator.mockRejectedValueOnce(fail)` first. It returns `{ key, failure }`, where `failure` is the rejected value, or `undefined` on success.
- `keyAfter(before)`: reads `IDEMPOTENCY_KEY_HEADER` from the `headers` option of the first `orvalMutator` call made after the first `before` calls that carries it.
- Constants `TRANSPORT_FAILURE`, `IN_FLIGHT` and `ANSWERS` hold the simulated failures.

## Relationships
- `src/infrastructure/http/index.ts`: supplies `orvalMutator`. The importing spec must mock it, because this file reads its mock calls to find the key. The header name `IDEMPOTENCY_KEY_HEADER` is imported from the sibling `idempotency.ts` in the same directory.
- Specs that call `keyedWriteCases` (not shown here): `src/modules/notes/tests/store.spec.ts`, `src/modules/returns/tests/store.spec.ts` and `src/modules/tasks/tests/store.spec.ts`.
- `src/modules/account/tests/auth-signup.spec.ts` and `src/modules/cart/composables/use-guest-cart.ts` are graph neighbors, but this file does not show any interaction with them.
- `src/infrastructure/utils/logger.ts` is a graph neighbor with no visible interaction in this file.

## Notes
- The caller's `orvalMutator` mock must answer the write with a valid body after the queued rejection. Otherwise the follow-up attempt fails.
- `send` must be repeatable with the same arguments.
- Keys are compared per attempt. Only requests made during that attempt count, so an earlier request cannot be mistaken for the key.
