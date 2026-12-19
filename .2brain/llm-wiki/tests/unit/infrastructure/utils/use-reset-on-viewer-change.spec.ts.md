---
source: tests/unit/infrastructure/utils/use-reset-on-viewer-change.spec.ts
<<<<<<< HEAD
source_sha256: 95cd7eae14528c792d8af2cbe9829a1be167d55ff8ff20661687bd903da53106
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:53:11.798954+00:00
=======
generated_at: 2026-12-19T06:42:14.862015+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-reset-on-viewer-change.spec.ts

## Purpose
Vitest unit tests for the `useResetOnViewerChange` composable. They verify that a store's reset callback fires only when the signed-in person leaves or is replaced, and not on the first sign-in or when the same person's record is merely refreshed.

## Key elements
<<<<<<< HEAD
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
=======
- **`viewerOf(id)`**: helper that builds a viewer object (`id`, `email` derived from the id, `role: 'customer'`, `verified: true`).
- **`beforeEach` setup**: activates a fresh Pinia with `setActivePinia(createPinia())`, creates `reset` as a `vi.fn()` stub, and calls `useResetOnViewerChange(reset)`.
- **Test cases**, each setting `useSessionStore().viewer` and awaiting `nextTick()` between changes:
  - First sign-in (undefined → viewer `a`): `reset` is not called.
  - Sign-out (viewer `a` → `undefined`): `reset` is called once.
  - Replacement (viewer `a` → viewer `b`): `reset` is called once.
  - Same person refreshed (viewer `a` → viewer `a` with a new email): `reset` is not called.

## Relationships
This file has no dependency-graph neighbors. It imports `useSessionStore` (from `@/infrastructure/session.ts`) and the composable under test (from `@/infrastructure/utils/use-reset-on-viewer-change.ts`), but neither is a tracked neighbor.

## Notes
- The tests rely on `await nextTick()` after each `viewer` assignment, so the composable's reaction is asynchronous (flushed on the next tick).
- The tests suggest the composable decides by viewer identity (`id`), not object identity or other fields. A new object with the same `id` and a changed email does not reset.
>>>>>>> core
