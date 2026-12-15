---
source: src/modules/cart/tests/guest-cart-storage.spec.ts
source_sha256: d6e1491aa3d2afae2ff789bd34b963f40b5e5861d614bedac3f63b573891528f
context_sha256: eee04eef24b6b38e30ea9656121bf436c67bfcacf3884add92ffbc6d74f27311
generated_at: 2026-12-14T11:02:04.544349+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/guest-cart-storage.spec.ts

## Purpose
Vitest spec for the guest cart's `localStorage` persistence. It pins down what a save/load round trip preserves, which stored values are rejected as untrustworthy, and that blocked or full storage never surfaces as an error to the visitor.

## Key elements
- **`readGuestCart`** tests:
  - Round trip: reads back what `writeGuestCart` saved.
  - Empty cases: nothing saved, non-JSON values, and storage that throws on `getItem` all give `[]`.
  - Edited values: lines that are valid are kept and malformed ones dropped. A line missing `quantity` and a bare string are both dropped.
  - Expiry: a cart saved 29 days before the passed-in `now` is read. One saved 31 days before is returned as `[]` and its key is removed.
  - Old format: a bare list (no envelope) reads as `[]`.
- **`writeGuestCart`** tests:
  - Saves `{ savedAt, lines }` under `GUEST_CART_STORAGE_KEY`, with `savedAt` taken from an optional time argument.
  - An empty cart removes the key instead of storing an empty list.
  - It does not throw when `setItem` or `removeItem` throws.
- **Merge attempt** tests (`readMergeAttempt` / `writeMergeAttempt`):
  - A `{ key, body }` object round trips.
  - Writing `undefined` clears `GUEST_MERGE_ATTEMPT_STORAGE_KEY`.
  - Invalid stored values read as `undefined`: not JSON, not an object, `null`, a missing `body`, or a non-text `key`.
  - None of read, write or remove throws when storage throws.
- **Non-envelope guest cart** tests: `null`, a number, a string, a single line object, and an envelope without a time all read as `[]`.
- `beforeEach` clears `localStorage`. Storage failures are simulated by spying on `Storage.prototype` methods with `vi.spyOn`.

## Relationships
Tests the exports of `src/modules/cart/guest-cart-storage.ts`: `GUEST_CART_STORAGE_KEY`, `GUEST_MERGE_ATTEMPT_STORAGE_KEY`, `readGuestCart`, `writeGuestCart`, `readMergeAttempt` and `writeMergeAttempt`. It uses no other project modules.

## Notes
- Time is controlled by passing an explicit timestamp to `writeGuestCart` and `readGuestCart`. No fake timers are used.
- The `Storage.prototype` spies are not restored anywhere in this file. Whether they leak between tests depends on the Vitest config (for example `restoreMocks`), which is not visible here.
