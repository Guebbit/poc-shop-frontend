---
source: src/modules/cart/idempotent-calls.ts
source_sha256: 44f4f90022c1751dad8517a5cf542f8abf1cc03b756c6af984180002ae916650
context_sha256: d0b069ff2c647f7fb4ea23587efdaa5d3700ebd5011598cbe4124dabb8278688
generated_at: 2026-12-14T10:52:04.399561+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/idempotent-calls.ts

## Purpose
Holds the transport rules for the cart's two keyed calls: the `Idempotency-Key` header on checkout, the retry ladder used while the server reports a checkout as still in flight, and which merge refusals are final. It is stateless. The store decides what each answer does to the cart.

## Key elements
- `IDEMPOTENCY_KEY_HEADER` – the header name (`'Idempotency-Key'`) that the backend's `idempotency` middleware reads on `POST /cart/checkout`.
- `IN_FLIGHT_RETRY_DELAYS_MS` – `[1000, 2000, 4000]`. This is the wait before each retry when the server answers `IDEMPOTENCY_IN_FLIGHT`.
- `isMergeRefusedForGood(error)` – returns `true` when the error is an answered response with status 400, 413 or 422. These mean the stored guest list is bad and a retry cannot fix it. The check uses `isAnswered`.
- `sendCheckout(checkoutData, key, delays?)` – calls the Orval `checkout` client with the key as a header. If the call rejects and `classifyCheckoutError(error).kind` is `'in-flight'` and a delay remains, it waits and calls itself again with the same key and the remaining delays. Any other error, or an exhausted ladder, is rethrown.
- `wait` (private) – a `setTimeout` promise wrapper.
- `MERGE_REFUSED_FOR_GOOD` (private) – the status set `{400, 413, 422}`.

## Relationships
- `./domain` (`checkout-errors.ts`, re-exported via `index.ts`) – supplies `classifyCheckoutError`, which identifies the `'in-flight'` case.
- `@api` (the generated Orval client) – supplies `checkout`. `@types` supplies `CheckoutRequest`.
- `@/infrastructure/utils/errors` – supplies `isAnswered`, used to read `status` from the error.
- `store.ts` – the consumer. It decides what the results do to the cart.
- The header name mirrors the contract on the backend side. `src/infrastructure/http/idempotency.ts` is a graph neighbor, but this file does not import it.
- Tests: `src/modules/cart/tests/idempotent-calls.spec.ts` covers this file. `store-checkout-key.spec.ts` and `cart-view-stale-refusal.spec.ts` are neighbors that exercise the related behavior.

## Notes
- A 409 in-flight answer means "not yet", never "no". The retry reuses the same key so the server replays the original order instead of creating a second one.
- With the default delays there are at most 3 retries (4 attempts) before the last error is thrown.
- The `delays` parameter is the recursion state. Each retry passes `delays.slice(1)`, so callers should normally omit it.
