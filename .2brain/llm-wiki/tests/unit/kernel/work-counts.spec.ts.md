---
source: tests/unit/kernel/work-counts.spec.ts
generated_at: 2026-12-19T12:25:45.703838+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/work-counts.spec.ts

## Purpose
Vitest unit spec for the kernel's work counts module (`src/kernel/work-counts.ts`). It verifies that a single writer replaces the counts, that readers follow the latest write, and that clearing empties every key.

## Key elements
- `afterEach(clearWorkCounts)`: resets the counts after each test so tests stay isolated.
- Test "hands a reader the count of its own key, and follows the next write":
  - `useWorkCount('salesOrders').value` is asserted with `toBeUndefined()` before any write.
  - After `setWorkCounts({ salesOrders: 4, returns: 1 })`, the reader returns `4`, and a new `returns` reader returns `1`.
  - After `setWorkCounts({ salesOrders: 0 })`, the existing `salesOrders` reader updates to `0`. The `returns` key is asserted with `toBeUndefined()`, so a write replaces the whole set and doesn't merge into it.
- Test "empties every key when the reader is gone": after `setWorkCounts` with two keys, `clearWorkCounts()` makes both `useWorkCount(...)` values pass `toBeUndefined()`.

## Relationships
Tests the exports `clearWorkCounts`, `setWorkCounts` and `useWorkCount` from the kernel work-counts module (imported as `@/kernel/work-counts.ts`). It has no graph neighbors.

## Notes
- `useWorkCount` returns an object with a `.value` property. A reader created earlier is reactive: it reflects later `setWorkCounts` calls without being re-created.
- The second test's title says "when the reader is gone", but the body just calls `clearWorkCounts()` directly.
