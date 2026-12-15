---
source: tests/support/unit/keyed-write-cases.ts
generated_at: 2026-12-14T14:33:55.282858+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/keyed-write-cases.ts

## Purpose
A shared Vitest helper that registers the standard test cases for any write sent with an `Idempotency-Key` through `sendKeyed`. Each store spec calls it with its own write, and it runs against that spec's mocked `orvalMutator`. This keeps the key-reuse rules the same across modules.

## Key elements
- `keyedWriteCases(send)`: the only export. Call it inside an action's `describe`. It registers five tests:
  - The same key is resent after a lost connection (`{ status: 0 }`), and again after the API's 409 `IDEMPOTENCY_IN_FLIGHT`. Each case also checks that the first attempt rejects with that exact failure.
  - A fresh key is sent after a success.
  - A fresh key is sent after a 422 or a 500, which are answers the API stores and replays for the same key. Each case also checks that the first attempt rejects with that exact failure.
- `attempt(send, fail?)`: calls the write once. If `fail` is given, it makes the next `orvalMutator` call reject with it. It returns `{ key, failure }`, where `key` is the key that attempt carried and `failure` is the rejected value, if any.
- `keyAfter(before)`: reads the `Idempotency-Key` header from the `orvalMutator` mock calls made after the first `before` calls. It returns the first one found.
- `TRANSPORT_FAILURE`, `IN_FLIGHT`, `ANSWERS`: the failure fixtures the cases use.

## Relationships
- `src/infrastructure/http/index.ts`: supplies `orvalMutator`, which the helper inspects through the Vitest mock API. The spec that calls the helper must have mocked it. The header name constant `IDEMPOTENCY_KEY_HEADER` is imported from the `idempotency.ts` file in the same directory.
- `src/modules/notes/tests/store.spec.ts`, `src/modules/returns/tests/store.spec.ts`, `src/modules/tasks/tests/store.spec.ts`: store specs that are neighbors in the graph. They are the natural callers of `keyedWriteCases`, passing their own keyed write as `send`.
- `src/modules/account/tests/auth-signup.spec.ts`: also a graph neighbor and likely a caller.
- `src/infrastructure/utils/logger.ts` and `src/modules/cart/composables/use-guest-cart.ts`: no direct interaction is visible in this file.

## Notes
- The spec's `orvalMutator` mock must answer the write with a valid body once the rejection has been consumed. The second attempt in each case depends on this.
- `send` must be repeatable with the same arguments.
- The helper reads the key from the first request during the attempt that carries the header. A later re-read after the write cannot be mistaken for it.
- The helper only tests key reuse and key renewal. It does not test the retry logic in `sendKeyed` itself.
