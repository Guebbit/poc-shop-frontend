---
source: src/modules/cart/composables/use-line-quantity.ts
source_sha256: 9613006c301ba9d6baa68c7a550146cbf1e315b9a00165218e5c4ea025233053
context_sha256: 8b60fb667a0dc4482b6d46b1fcd0041e155dd3beab7711617d992f466b223689
generated_at: 2026-12-14T10:50:06.034348+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/composables/use-line-quantity.ts

## Purpose
A Vue composable that lets the cart UI step a line's quantity without racing the API. Clicks on a product's stepper are debounced into one trailing request per product, carrying the final number. A local `pending` map is shown on screen immediately, so the visitor doesn't wait on the round trip. It replaces calling `updateCartItem` on every click, which put several requests in flight with nothing ordering the responses, so the wrong quantity could win on slow connections.

## Key elements
- `useLineQuantity(update, onError, delayMs = 400)` is the only export. `update` sends a quantity (the store's `updateCartItem`). `onError` reports failures (the view's toast). `delayMs` is the debounce window.
- `quantityOf(productId, stored)` returns the pending quantity if one exists, otherwise the stored one.
- `stepQuantity(productId, stored, step, quantityAvailable?)` computes the next quantity with `steppedQuantity`, writes it to `pending`, and triggers that product's debounced sender.
- `forget(productId)` cancels the line's timer and drops its pending entry. Call it before a removal.
- `forgetAll()` cancels every timer and clears all pending entries. It is for "Clear cart".
- `flushPending()` fires every outstanding debounced send immediately without waiting for it. It is for unmount.
- `sendPendingKeepalive(send)` hands each pending quantity to a caller-supplied `send`, cancels the timers, and clears `pending`. It is for `pagehide`, and `send` must survive page unload (a keepalive request).
- `settle()` flushes, then waits for all in-flight requests. It rejects if any failed. It is for checkout.
- Internal state:
  - `pending` is a `ref` map of productId to quantity.
  - `senders` is a plain `Map` of per-product debounced functions, created lazily.
  - `inFlight` is a `Map` of per-product request promises that resolve to a success boolean.

## Relationships
- Imports `steppedQuantity` from `../domain` (defined in `src/modules/cart/domain/quantity.ts`) to compute the next quantity, including the `quantityAvailable` ceiling.
- Uses `debounce` from `lodash-es` and `ref` from `vue`.
- `src/modules/cart/components/SignedInCart.vue` and `src/modules/cart/tests/use-line-quantity.spec.ts` are listed as graph neighbors. The file's comments say the `update` and `onError` arguments are the store's `updateCartItem` and the view's toast, so the view is the intended consumer.

## Notes
- Debounce is per product, so two lines stepped together never cancel each other.
- A request's cleanup (`finally`) clears `pending` and `inFlight` only if the entry still belongs to that request. A click made during the request, or a newer request, is not overwritten.
- Unmount flushes and never cancels, so a step the visitor made isn't lost.
- `forget` and `forgetAll` cancel on purpose. A queued step would otherwise fire after a removal or clear and recreate the line.
- Failures are reported through `onError` and the in-flight promise resolves to `false` rather than rejecting. Only `settle()` turns a failure into a rejection (`Error('a cart line quantity failed to reach the server')`).
- `flushPending` alone doesn't wait for requests. Use `settle()` when later steps must happen after the requests land, as in checkout.
- `senders` is deliberately not reactive, to avoid re-rendering every line when a timer is created.
