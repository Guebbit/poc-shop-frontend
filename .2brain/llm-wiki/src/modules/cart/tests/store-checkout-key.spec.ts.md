---
source: src/modules/cart/tests/store-checkout-key.spec.ts
source_sha256: f00be67c48e635e13e8d7d6f3499c3a583c3efd949e7969ca14d4fa0833d383d
context_sha256: e64d2b9d3d02cd1e0b5bca1cbbbccd5151c5e1fbe8815dca588d3e138a4ab17a
generated_at: 2026-12-14T11:05:19.873900+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/store-checkout-key.spec.ts

## Purpose
Vitest spec for the cart store's handling of the `Idempotency-Key` sent with `POST /cart/checkout`. It pins down the client-side rule that a key follows a fingerprint of the order (body, cart lines, shipping choice) and the person, survives a reload, and ends once a verdict is known. The server behaviour it assumes is described in the module doc: 422 `IDEMPOTENCY_KEY_MISMATCH` when a key is reused with another body, 409 `IDEMPOTENCY_IN_FLIGHT` while the first attempt runs, and replay of a recorded outcome (a 5xx too).

## Key elements
- `wireModulesIntoCore()` and `vi.mock('@api', ...)`: wire the modules and replace every cart API function (`getCart`, `checkout`, etc.) with `vi.fn()`.
- `freshStore` / `disposeAll` (from `trackStores()`): create stores and dispose them in `afterEach`.
- `loadedStore()`: builds a store that has already fetched a two-unit cart (`p1` x2). A checkout names the page's total, so it refuses to run before a cart was read.
- `sentPairs()`: returns the `{ key, body }` pairs from the mocked `checkout` calls. It reads the key from the `Idempotency-Key` header and JSON-stringifies the body.
- `beforeEach` / `afterEach`: clear `localStorage` and `sessionStorage`, set a new Pinia, reset mocks, restore real timers.
- `describe('one Idempotency-Key, one body')`:
  - A lost answer followed by a different body must not reuse the first key for that new body.
  - The same order after a lost answer, a reload, or a 503 keeps the key, so the retry replays.
  - A different signed-in person does not inherit the key.
  - A refusal the server will repeat (409 `CART_INSUFFICIENT_STOCK`) ends the key.
  - A bare 500 (`INTERNAL`) or the API's own 503 (`SERVICE_UNAVAILABLE`, `QUERY_TIMEOUT`) ends the key when the cart is re-read and is still full.
  - If that re-read fails too, the key is kept.
  - After a bare 500 the cart is re-read exactly once, and it is left empty if the order was written.
- `describe('an attempt the server says is still running')`, using fake `setTimeout` timers:
  - On 409 `IDEMPOTENCY_IN_FLIGHT` the call is retried under the same key after each `IN_FLIGHT_RETRY_DELAYS_MS` wait and resolves with the replayed order.
  - After the last wait it gives up but keeps the key. The next press sends the same key again, for `IN_FLIGHT_RETRY_DELAYS_MS.length + 2` calls in total.

## Relationships
- `src/modules/cart/idempotent-calls.ts`: provides `IN_FLIGHT_RETRY_DELAYS_MS`, which the in-flight tests use to advance fake timers and count attempts.
- `src/modules/cart/tests/cart-fixtures.ts`: `aCart` and `anOrder` build the mocked cart and order responses.
- `src/modules/cart/tests/cart-interleave.ts`: `signInAs` switches the signed-in person in the per-person key test.
- `src/modules/cart/tests/track-stores.ts`: `trackStores` supplies the store factory and its cleanup.
- `tests/support/unit/async-answers.ts`: `answered`, `lostAnswer` and `apiRejection` build the mocked resolved, lost-response and HTTP-error outcomes.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` is called at import time to set up the module wiring.
- `@api`: mocked in full, so no real network calls are made.

## Notes
- A "lost answer" means the request's response never arrived, so the server may or may not have placed the order. The tests treat that as a reason to keep the key when the body is unchanged.
- A 5xx is kept or ended depending on what the cart re-read shows. If the cart is still full, no order was written and the server would replay the stored error, so the key ends. If the cart is empty, or the re-read fails, the key is kept.
- A plain 503 (`UNAVAILABLE`) is treated as "server did not act", so the key is kept. The API's own 503 codes (`SERVICE_UNAVAILABLE`, `QUERY_TIMEOUT`) are recorded under the key, so they end it.
- Persistence is checked by resetting Pinia while leaving `sessionStorage` alone, which simulates a reload. The spec itself doesn't say which storage holds the key, only that a new store reads it "from the tab".
- `src/modules/cart/tests/cart-fixtures.ts` is imported twice, as two separate import lines.
