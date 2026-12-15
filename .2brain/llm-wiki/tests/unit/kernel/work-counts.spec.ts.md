---
source: tests/unit/kernel/work-counts.spec.ts
generated_at: 2026-12-14T14:54:59.141723+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/work-counts.spec.ts

## Purpose
Vitest unit tests for the kernel's work-counts module (`src/kernel/work-counts.ts`, imported via the `@/kernel/work-counts.ts` alias). They verify the module's contract: a single writer replaces the full set of counts, readers follow the latest value for their key, and clearing empties every key.

## Key elements
- `afterEach(clearWorkCounts)`: resets the shared counts after every test so state doesn't leak between tests.
- Test "hands a reader the count of its own key, and follows the next write":
  - `useWorkCount('salesOrders')` returns a reader whose `.value` is not defined (asserted with `toBeUndefined`) before any write.
  - After `setWorkCounts({ salesOrders: 4, returns: 1 })`, the existing reader sees `4`, and a new reader for `returns` sees `1`.
  - After `setWorkCounts({ salesOrders: 0 })`, the original reader sees `0`, and `returns` is not defined again. A write replaces the whole set of counts rather than merging into it.
- Test "empties every key when the reader is gone": after setting `salesOrders` and `inventory`, calling `clearWorkCounts()` makes both read as not defined (`toBeUndefined`).

## Relationships
Imports `clearWorkCounts`, `setWorkCounts`, and `useWorkCount` from the module under test via the `@/kernel/work-counts.ts` alias. It has no graph neighbors.

## Notes
- The reader obtained from `useWorkCount` is long-lived and reactive: the test reads `orders.value` after later writes and sees the updated value. It exposes a `.value` property.
- The second test's title says "when the reader is gone", but the body only calls `clearWorkCounts()`. It does not remove or dispose any reader.
