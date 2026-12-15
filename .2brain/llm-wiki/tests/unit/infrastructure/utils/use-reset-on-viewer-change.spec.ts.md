---
source: tests/unit/infrastructure/utils/use-reset-on-viewer-change.spec.ts
source_sha256: 95cd7eae14528c792d8af2cbe9829a1be167d55ff8ff20661687bd903da53106
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:53:11.798954+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-reset-on-viewer-change.spec.ts

## Purpose
Vitest unit tests for the `useResetOnViewerChange` composable. They verify that a store's reset callback fires only when the signed-in person leaves or is replaced, and not on the first sign-in or when the same person's record is merely refreshed.

## Key elements
- `viewerOf(id)`: helper that builds a viewer object (`id`, `email`, `role: 'customer'`, `verified: true`).
- `beforeEach`: activates a fresh Pinia, creates `reset` as a `vi.fn()` stub, and registers it via `useResetOnViewerChange(reset)`.
- Test cases (each sets `useSessionStore().viewer`, awaits `nextTick()`, then asserts on `reset`):
  - First sign-in (`undefined` → `a`): `reset` is not called.
  - Sign-out (`a` → `undefined`): `reset` is called once.
  - Account replaced (`a` → `b`): `reset` is called once.
  - Same person refreshed (`a` → `a` with a different email): `reset` is not called.

## Relationships
No graph neighbors are listed for this file; it is not linked to other files in the dependency graph. It exercises the composable `useResetOnViewerChange` by assigning the `viewer` property of the session store (`useSessionStore`), and relies on Pinia (`createPinia`, `setActivePinia`) and Vue's `nextTick`.

## Notes
- Each change is followed by `await nextTick()`, so the tests assume the composable reacts through Vue's asynchronous reactivity flush.
- Viewer identity is judged by `id`. The refresh test changes only `email` and expects no reset.
