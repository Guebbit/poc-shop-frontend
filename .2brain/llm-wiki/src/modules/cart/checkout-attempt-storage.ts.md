---
source: src/modules/cart/checkout-attempt-storage.ts
generated_at: 2026-12-14T10:47:12.278269+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/checkout-attempt-storage.ts

## Purpose
Remembers the checkout attempt currently in progress (its `Idempotency-Key`, the owning viewer, and a fingerprint of the order) in `sessionStorage`. If the page reloads while a checkout is unanswered, the retry reuses the same key, so the server replays the order instead of creating a second one. The attempt is dropped when the tab closes. All storage access is guarded, so if storage is blocked the attempt still works for the lifetime of the page.

## Key elements
- `CHECKOUT_ATTEMPT_STORAGE_KEY`: the storage key, taken from `BROWSER_STORAGE_NAME.checkoutAttempt`.
- `CheckoutAttempt`: the saved shape, `{ viewerId, fingerprint, key }`.
- `readCheckoutAttempt()`: reads the saved attempt from session storage. It returns `undefined` if nothing is saved, the value is not a valid attempt (all three fields must be strings), or storage is unavailable.
- `writeCheckoutAttempt(attempt)`: saves the attempt, or removes it when passed `undefined`.
- `endCheckoutAttempt()`: clears the saved attempt, so the next checkout gets a new key.
- `checkoutKeyFor(body, cart, viewerId)`: returns the `Idempotency-Key` to send. It computes the fingerprint and returns the saved key if both the viewer and the fingerprint match. Otherwise it generates a new key with `crypto.randomUUID()`, saves it, and returns it.

## Relationships
- `src/modules/cart/domain/index.ts` (which exposes `checkoutFingerprint`; the related `src/modules/cart/domain/checkout-attempt.ts` is a graph neighbor): supplies `checkoutFingerprint(body, cart)`, used by `checkoutKeyFor` to bind a key to a specific order.
- `src/modules/cart/index.ts` and `src/modules/cart/store.ts` are graph neighbors. The file content does not show how they use this module, so no interaction is described.

## Notes
- A key is reused only when both `viewerId` and the fingerprint match. A different signed-in person never inherits another person's key, and `viewerId` is `''` when nobody is signed in.
- A refused storage write only loses the reload replay. The retry then mints a new key, as it would in an app with no storage.
- `checkoutKeyFor` writes to storage as a side effect whenever it mints a new key.
- Ending an attempt (`endCheckoutAttempt`) is the caller's responsibility. This file does not decide when an attempt ends.
- Storage name and safe read/write helpers come from `@/infrastructure/browser-storage.ts` and `@/infrastructure/utils/safe-storage.ts`; `CartResponse` and `CheckoutRequest` types come from `@types`.
