---
source: tests/unit/ui/use-touch-friendly-size.spec.ts
source_sha256: ea9d66248ebb569ccef41667eaeb35b851e8cdd211acd451f23c4c58f45acd4a
context_sha256: 159984057f9844fca37dbd6aaf7afaabc64d951a6c022b5635045f60decf94c8
generated_at: 2026-12-14T15:13:52.366446+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-touch-friendly-size.spec.ts

## Purpose
Vitest unit tests for the composables in `src/ui/composables/use-touch-friendly-size.ts`. They check that row-action buttons stay compact (small) with a mouse on a wide screen, and grow to a finger-sized target when the viewport is `mobile` (Vuetify's flag, below `sm`) or the primary pointer is coarse.

## Key elements
- `mobile` — a module-level `ref(false)` standing in for Vuetify's `mobile` display flag. Each test sets it directly.
- `vi.mock('vuetify', ...)` — replaces `useDisplay` so it returns `{ mobile }`.
- `stubPointer(coarse)` — uses `vi.stubGlobal` to replace `matchMedia`. Only the query `(pointer: coarse)` matches, and only when `coarse` is true. `addEventListener` and `removeEventListener` are no-ops.
- `useTouchFriendlySize` tests:
  - The table covers the four mobile/coarse combinations. Result is `'small'` only when neither is set, otherwise `'large'`.
  - A second test checks that the returned value reacts when `mobile` flips after creation.
- `useTouchTarget` tests: return `undefined` when neither is set, and `TOUCH_TARGET_PX` when either is set. This is for buttons where a size prop would change the look.
- `useTouchChipSize` tests: return `'small'` when neither is set, and `'x-large'` when either is set.

## Relationships
- `tests/support/stub.ts` supplies `asStub`, used to build the partial `MediaQueryList` object (`matches`, `addEventListener`, `removeEventListener`) returned by the stubbed `matchMedia`.

## Notes
- Each composable call runs inside `effectScope().run(...)`. The `mobile` ref and the `matchMedia` stub are set before each call.
- The "follows the viewport" test only flips `mobile` and does not change the pointer stub. Reactivity to pointer changes is not tested, since the stubbed listener methods do nothing.
- The `mobile` ref is shared module state and is reset by each test, which sets it explicitly.
