---
source: tests/unit/ui/dialog.spec.ts
generated_at: 2026-12-14T15:08:48.131503+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/dialog.spec.ts

## Purpose
Unit tests for `useDialogStore`, a Pinia store that holds a queue of confirmation questions, each answered by exactly one promise. The store is imported through the `@/ui/dialog.ts` module alias. The tests exercise the store directly, with no component tree. The host component is described as a thin Vuetify wrapper, so the contract lives in the store: `confirm` resolves with the viewer's answer, in order, and a dismissal is `false`.

## Key elements
- `beforeEach`: installs a fresh Pinia with `setActivePinia(createPinia())`, so each test gets an isolated store.
- **queues the question**: `confirm({ message, color })` adds one entry to `store.queue` that matches the given options.
- **carries the link**: a `link` (`to`, `label`, `note`) is passed through unchanged to the queued item. When no link is given, the item has no `link` property.
- **accept / decline**: `store.answer(true)` resolves the pending `confirm` promise with `true`, and `answer(false)` resolves it with `false`.
- **ordering**: `answer` resolves only the first question in the queue, so one click answers one question. Questions resolve in the order they were asked, and the queue ends up empty.
- **`declineAll`**: resolves every pending question with `false` and empties the queue.
- **empty queue**: calling `answer(true)` with nothing asked does not throw.

## Relationships
Its only import from the codebase is `useDialogStore` from `@/ui/dialog.ts`. The other imports are `vitest` and `pinia`. The dependency graph lists no neighbors, so there are no other tracked interactions.

## Notes
- Tests that don't await `confirm` use `void` and an ESLint disable for `no-floating-promises`. The stated reason is that `confirm` settles with the viewer's answer and never rejects.
- Async tests return the `expect(...).resolves` assertion or a `Promise.all` chain instead of using `async`/`await`.
