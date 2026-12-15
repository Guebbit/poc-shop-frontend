---
source: src/modules/cart/tests/idempotent-calls.spec.ts
source_sha256: 8f4db8ee3729c3db7534c56457cc0662e5c02155d9ae34ffe84b4f293e1bfcf5
context_sha256: 3c536ecef9c3745981caf99d1e13031307f5cce8c76b63119ef467eb404dfaf1
generated_at: 2026-12-14T11:03:22.518269+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/idempotent-calls.spec.ts

## Purpose
Vitest unit spec for the transport rules in `idempotent-calls.ts`. It checks that `sendCheckout` retries an in-flight 409 under the same idempotency key, once per delay, and rethrows any other refusal immediately. It also checks that `isMergeRefusedForGood` treats only answered 400, 413 and 422 responses as final.

## Key elements
- `vi.mock('@api', ...)`: replaces the `checkout` API function with a `vi.fn()`, so no real requests are made.
- `BODY`: an empty `CheckoutRequest` stub, since the calls never read the body. Only the key and the retry count are asserted.
- `afterEach(vi.resetAllMocks)`: resets mock state between tests.
- `describe('sendCheckout')`:
  - Two `IDEMPOTENCY_IN_FLIGHT` 409s followed by a success with delays `[0, 0]` gives 3 calls. Every call's config must equal `{ headers: { [IDEMPOTENCY_KEY_HEADER]: 'key-1' } }`.
  - A persistent 409 with delays `[0]` rejects with `status: 409` after 2 calls.
  - A 422 `CART_CHANGED` rejects with `status: 422` after a single call, with no retry.
- `describe('isMergeRefusedForGood')`:
  - Returns `true` for answered 400, 413 and 422.
  - Returns `false` for answered 409, 500 and 503.
  - Returns `false` for a lost answer (`lostAnswer()`).

## Relationships
- `src/modules/cart/idempotent-calls.ts`: the module under test. The spec imports `sendCheckout`, `isMergeRefusedForGood` and `IDEMPOTENCY_KEY_HEADER` from it.
- `src/modules/cart/tests/cart-fixtures.ts`: supplies `anOrder()`, the payload for the successful checkout response.
- `tests/support/unit/async-answers.ts`: supplies `apiRejection(status, code)`, `lostAnswer()` and `answered(...)`, which build the rejected and resolved values for the mocked `checkout`.
- `tests/support/stub.ts`: supplies `asStub`, used to build `BODY`.

## Notes
- The delays array passed to `sendCheckout` sets the retry budget. `[0]` allows one retry (2 calls total) and `[0, 0]` allows two. The zero delays keep the tests fast.
- Imports of the support files use explicit `.ts` extensions and relative paths. The `idempotent-calls` import has no extension.
