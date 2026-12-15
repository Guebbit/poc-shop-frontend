---
source: src/modules/products/tests/availability.spec.ts
source_sha256: fa4c185cea40fd481ad80931e1393edf0e4fcd118ecae2208058d0b7a6a72b79
context_sha256: ee259bfaaf7126a52ca1b7c1cf8ed3866b723f7093e79e82dd16325774f17de0
generated_at: 2026-12-14T12:22:08.370499+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/availability.spec.ts

## Purpose
Vitest spec for the availability port in `src/modules/products/availability.ts`. It pins down the port's contract: one writer records what the server answered, readers look answers up per product, a product the server omitted ("left out") is distinguishable from one never asked, and clearing wipes all state.

## Key elements
- `afterEach(clearAvailability)`: resets the port's state after every test, so tests don't leak into each other.
- **Recorded answer test**: `recordAvailability(id, answer, askedAt)` makes `availabilityOf(id)` return the answer and `availabilityAskedAt(id)` return the timestamp. Both return `undefined` for an unrecorded product.
- **Left out vs. never asked test**: recording `undefined` as the answer makes `isLeftOut(id)` true while `availabilityOf` stays `undefined`. A product never recorded is not left out.
- **Replacement test**: a later `recordAvailability` for the same product overwrites the earlier answer (e.g. `in_stock` becomes `out_of_stock`), and `isLeftOut` is false afterwards.
- **Stock count test**: `recordStockCount(id, n)` is stored separately and read with `stockCountOf(id)`. Recording `undefined` forgets it.
- **Clear test**: `clearAvailability()` empties answers, asked-at times and stock counts.

## Relationships
Imports `recordAvailability`, `availabilityOf`, `availabilityAskedAt`, `isLeftOut`, `recordStockCount`, `stockCountOf` and `clearAvailability` from `src/modules/products/availability.ts`. That is the only module under test.

## Notes
- The stock count is independent of the availability answer. The tests record them with separate calls, and only the clear test checks both are removed together.
- Answers are plain objects shaped `{ productId, availability }`. The tests use `'in_stock'` and `'out_of_stock'` as values.
- The module relies on `afterEach(clearAvailability)`, so the port appears to hold module-level state shared across tests.
