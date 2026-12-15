---
source: src/modules/inventory/tests/availability-fetch.spec.ts
source_sha256: 3404792e072f931e91fa294a166828501090983f7bf6d2ae98eb5fa2accb556a
context_sha256: 9b69006ab7af6b5ccda4d85127364d99ebd6966427a7d3c837e73dc033fcebde
generated_at: 2026-12-14T11:17:44.275119+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/availability-fetch.spec.ts

## Purpose
Vitest spec for `fetchAvailability`, the function that reads product availability from the server and writes it to the products module's availability store (the "kernel port"). It covers batching, deduplication, freshness-based skipping, the difference between a product that was never asked about and one the server omitted, and failure handling.

## Key elements
- **`answerWith(leaveOut)`**: test helper. It mocks `listProductAvailability` so every requested id comes back as `in_stock`, except the ids in `leaveOut`.
- **`beforeEach`**: calls `clearAvailability()` and resets the `listProductAvailability` mock before each test.
- **`describe('fetchAvailability')`**:
  - Each answer is stored under its product id.
  - A product the server left out is `isLeftOut`, and `availabilityOf` returns nothing for it (the test asserts `toBeUndefined`). A never-asked id is not left out.
  - Duplicate ids produce one call with `{ id: ['a'] }`.
  - 250 ids are split into requests of 100, 100 and 50.
  - `availabilityAskedAt` records a time greater than 0.
  - An empty id list makes no call.
- **`describe('freshness')`**: the second argument is the maximum age in ms.
  - With `30_000`, a recent entry is not re-read.
  - With `0`, every call re-reads.
  - With a mix of old and fresh ids, only the stale one is re-requested. The test ages an entry by calling `recordAvailability` with `Date.now() - 31_000`.
- **`describe('a failed read')`**: when `listProductAvailability` rejects, `fetchAvailability` rejects with the same error. The previously stored availability is kept.

## Relationships
- Tests `fetchAvailability`, imported from `../composables/use-watch-availability`.
- Mocks `listProductAvailability` from `@api`, keeping the other real exports via `importOriginal`.
- Asserts on the store API from `@/modules/products`: `availabilityOf`, `availabilityAskedAt`, `clearAvailability`, `isLeftOut` and `recordAvailability`.
- Uses the `ProductAvailability` type from `@types`.
- `src/modules/cart/tests/guest-cart.property.spec.ts` is a graph neighbor. This file shows no direct interaction with it.

## Notes
- The store is global, so tests depend on `clearAvailability()` in `beforeEach` for isolation.
- The "asks nothing for no ids" test does not call `answerWith`. It relies on the mock having been reset.
