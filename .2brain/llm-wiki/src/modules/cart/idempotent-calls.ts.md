---
source: src/modules/cart/idempotent-calls.ts
source_sha256: 44f4f90022c1751dad8517a5cf542f8abf1cc03b756c6af984180002ae916650
context_sha256: 8e7c6a05a380c74f1fdeaf2de3f915678a12db4b851a4fa0b9e9c357a2f00dfd
generated_at: 2026-12-19T11:21:16.433681+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/idempotent-calls.ts

## Purpose
Holds the transport rules for the cart's two keyed calls: the `Idempotency-Key` header, the in-flight retry ladder for checkout, and which merge refusals are final. It is stateless. The store decides what the answers do to the cart.

## Key elements
- `IDEMPOTENCY_KEY_HEADER` – the header name (`'Idempotency-Key'`) the backend's `idempotency` middleware reads on `POST /cart/checkout`.
- `IN_FLIGHT_RETRY_DELAYS_MS` – `[1000, 2000, 4000]`, the waits before each retry when the server answers `IDEMPOTENCY_IN_FLIGHT`.
- `isMergeRefusedForGood(error)` – returns `true` when the error is an answered 400, 413 or 422. These mean the stored guest list is bad, so a retry cannot succeed. It uses `isAnswered` from `@/infrastructure/utils/errors`.
- `sendCheckout(checkoutData, key, delays?)` – calls the Orval `checkout` client from `@api` with the key as a header. If the error is classified as `'in-flight'` and delays remain, it waits for the next delay and calls itself again with the **same key** and `delays.slice(1)`. Any other error, or running out of delays, is rethrown.
- `MERGE_REFUSED_FOR_GOOD` and `wait` are private helpers.

## Relationships
- Uses `classifyCheckoutError` from `./domain` (`src/modules/cart/domain/index.ts`, with the error logic in `src/modules/cart/domain/checkout-errors.ts`) to detect the `'in-flight'` kind.
- `src/modules/cart/store.ts` is the stateful consumer. Per the module doc, it decides what these answers do to the cart. `src/modules/cart/index.ts` is the module entry.
- Tests: `src/modules/cart/tests/idempotent-calls.spec.ts` covers this file directly. `src/modules/cart/tests/store-checkout-key.spec.ts` and `src/modules/cart/tests/cart-view-stale-refusal.spec.ts` are neighbors that exercise the keyed calls through the store or cart view.

## Notes
- A 409 in-flight answer means "not yet", never "no". Reusing the same key makes the retry replay the original order instead of creating a second one.
- With the defaults there are at most 3 retries, so 4 requests and about 7 seconds of waiting in total.
- `delays` is a parameter so callers and tests can override the ladder.
