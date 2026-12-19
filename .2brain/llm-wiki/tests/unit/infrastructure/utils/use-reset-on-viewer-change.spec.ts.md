---
source: tests/unit/infrastructure/utils/use-reset-on-viewer-change.spec.ts
source_sha256: 95cd7eae14528c792d8af2cbe9829a1be167d55ff8ff20661687bd903da53106
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:24:54.664067+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-reset-on-viewer-change.spec.ts

## Purpose
Unit tests for the `useResetOnViewerChange` composable. They check that a store's per-person state is reset only when the signed-in person leaves or is replaced. A first sign-in or a refresh of the same person's record must not trigger a reset.

## Key elements
- `viewerOf(id)`: test helper that builds a viewer object (`id`, `email`, `role: 'customer'`, `verified: true`).
- `reset`: a `vi.fn()` stub passed to `useResetOnViewerChange` in `beforeEach`. Each test uses a fresh Pinia via `setActivePinia(createPinia())`.
- Test cases, each changing `useSessionStore().viewer` and awaiting `nextTick()`:
  - **First sign-in** (`undefined` to viewer `a`): `reset` is not called.
  - **Sign-out** (`a` to `undefined`): `reset` is called once.
  - **Replacement** (`a` to `b`): `reset` is called once.
  - **Same-person refresh** (`a` to `a` with a new email): `reset` is not called.

## Relationships
- The dependency graph lists no neighbors for this file.
- It imports `useSessionStore` (from the session module under `@/infrastructure`) and drives the composable by assigning the store's `viewer` property directly.
- It imports `useResetOnViewerChange` (from the `utils` module under `@/infrastructure`), which is the unit under test.

## Notes
- The composable is registered once in `beforeEach` with no component or effect scope. The tests rely on the watcher flushing after `nextTick()`.
- The tests imply that viewers are compared by `id`, because a refresh with a changed email does not reset. The implementation is not in this file, so that is an inference.
