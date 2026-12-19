---
source: src/modules/cart/checkout-attempt-storage.ts
source_sha256: 83069e5f1a268cd4c7c472c21e4bdb10d97b64646ec083664cbd9d25ad12f2d6
context_sha256: b5f36f63395ff84c8f912bdce12aab24b0a0d9e403ca19529062acff6658a855
generated_at: 2026-12-19T11:19:55.451754+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/checkout-attempt-storage.ts

## Purpose
Remembers the checkout attempt in progress in `sessionStorage`: the `Idempotency-Key` it is sent under, the viewer it belongs to, and a fingerprint of the order. After a reload in the middle of an unanswered checkout, the retry reuses the same key, so the server replays the order instead of placing a second one. The key goes away with the tab. All storage access is guarded. If an attempt cannot be saved, it still works for as long as the page lives.

## Key elements
- `CHECKOUT_ATTEMPT_STORAGE_KEY`: the storage key, taken from `BROWSER_STORAGE_NAME.checkoutAttempt`.
- `CheckoutAttempt`: the saved shape, with `viewerId` (the signed-in person it belongs to), `fingerprint` (what the key is bound to) and `key` (the `Idempotency-Key` header value).
- `readCheckoutAttempt()`: reads the saved attempt through `readJson('session', ...)`. It returns `undefined` if nothing is saved, the value is not an object with three string fields, or storage is unavailable.
- `writeCheckoutAttempt(attempt)`: saves the attempt with `writeJson`. Passing `undefined` removes it.
- `endCheckoutAttempt()`: clears the saved attempt, so the next checkout gets a new key.
- `checkoutKeyFor(body, cart, viewerId)`: returns the key for the order about to be sent. It computes `checkoutFingerprint(body, cart)` and reuses the saved key if both `viewerId` and fingerprint match. Otherwise it creates a key with `crypto.randomUUID()`, saves the new attempt and returns the new key.

## Relationships
- Imports `checkoutFingerprint` from `./domain`, the cart domain barrel (`src/modules/cart/domain/index.ts`). The fingerprint is built from the request body, cart lines and shipping choice. `src/modules/cart/domain/checkout-attempt.ts` is a graph neighbor in the same domain folder. The file content does not show which of the two defines the function.
- Uses `BROWSER_STORAGE_NAME` and the `readJson`/`writeJson` helpers from the infrastructure layer.
- Uses the `CartResponse` and `CheckoutRequest` types from `@types`.
- `src/modules/cart/index.ts` and `src/modules/cart/store.ts` are neighbors of this file in the dependency graph. The file content does not show how they use it.

## Notes
- A different `viewerId` or fingerprint means a new key. A different person therefore never inherits an attempt.
- A refused write only costs the reload replay: the retry mints a new key, as if there were no storage.
- `viewerId` is `''` when nobody is signed in.
- Nothing in this file ends an attempt on its own. Callers have to call `endCheckoutAttempt()`.
