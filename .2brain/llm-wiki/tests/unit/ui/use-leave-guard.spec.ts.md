---
source: tests/unit/ui/use-leave-guard.spec.ts
<<<<<<< HEAD
source_sha256: e5eedd3abe897272d005ef09070c4f5f8f097027c39c5eec4412ed61f3d08ea6
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:12:38.233606+00:00
=======
generated_at: 2026-12-19T06:49:08.577111+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-leave-guard.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for the `useLeaveGuard` composable (`src/ui/composables/use-leave-guard.ts`, imported via the `@/` alias). They verify that a dirty staff form asks for confirmation before a navigation discards it, and stays silent when nothing would be lost: the form is clean, it was just saved, or the session is already over.

## Key elements
- **`registered` / `vi.mock('vue-router')`**: `onBeforeRouteLeave` is mocked to capture the guard the composable registers, so tests call `registered.guard?.()` directly.
- **Test setup**: a fresh Pinia and an `effectScope` per test (stopped in `afterEach`). `useDialogStore().confirm` is replaced by a spy that resolves to a controllable `answer`. The tests flip shared `dirty` (a ref) and `signedIn` (a plain variable read through a getter).
- **Core cases**:
  - A clean form returns `true` with no prompt.
  - A dirty form prompts, and the guard resolves to the viewer's answer (`false` cancels the leave).
  - Caller-supplied dialog text (`title`, `confirmLabel`) is used, with defaults kept for omitted fields such as `cancelLabel`.
  - After `markSaved()` the guard stays silent even if `dirty` is still true.
  - It asks again once the form has gone clean and is then edited again.
  - A signed-out session leaves silently.
- **`beforeunload` test**: the event is default-prevented only while the form is dirty, and not again after `markSaved()`.
- **`with a commit step` block**: passes a `commit` callback as the third argument. A real focused `<input>` is attached to the document.
  - The guard calls `commit` before deciding. If `commit` reports nothing unsaved, the guard leaves without a prompt. If it reports something unsaved, the guard asks once.
  - `commit` is not called when the form is clean or the session is over.
  - `commit` is never called for tab close (`beforeunload`).
  - If the viewer stays, focus returns to the field that `commit` blurred. If the viewer leaves, focus is left alone.

## Relationships
- This file has no dependency-graph neighbors. Within the test code itself, it imports the composable under test, stubs `confirm` on the dialog store, and replaces `vue-router`'s `onBeforeRouteLeave` with a mock.

## Notes
- The signature the tests exercise is `useLeaveGuard(dirty, isSignedIn, commit?, text?)`. The `commit` argument is passed as `undefined` when only text is given.
- `registered.guard` holds only the most recently registered guard. The tests that create a second scope (custom text, `commit`) rely on that, so the earlier scope's guard is overwritten.
- The `commit` mock blurs the focused field, mimicking the real step, where blurring a cell is what saves it.
=======
Vitest unit tests for the `useLeaveGuard` composable (`src/ui/composables/use-leave-guard.ts`). They check that a dirty staff form asks for confirmation before a navigation discards it, and stays silent when nothing would be lost: the form is clean, was just saved, or the session is already over.

## Key elements
- **`registered` (via `vi.hoisted`)**: holds the guard function that the composable passes to the mocked `onBeforeRouteLeave`, so tests can call it directly.
- **`vi.mock('vue-router')`**: replaces `onBeforeRouteLeave` with a stub that captures the guard.
- **Test setup**: creates a fresh Pinia, resets the `dirty` ref, and sets `signedIn` and `answer` flags. It replaces the dialog store's `confirm` with a spy that resolves to `answer`. It runs `useLeaveGuard(dirty, () => signedIn)` inside an `effectScope`, which `afterEach` stops so listeners don't leak.
- **Main cases**:
  - A clean form leaves without a prompt.
  - A dirty form prompts, and the guard resolves `false` if the viewer stays or `true` if they accept.
  - Custom dialog `title` and `confirmLabel` are passed through, and the default `cancelLabel` is kept.
  - After `markSaved()`, the guard stays silent even though the form still reads dirty. It prompts again once the form goes clean and is then dirtied again.
  - A signed-out session leaves silently.
  - A `beforeunload` event is default-prevented only while the form is dirty and unsaved.
- **`with a commit step` block**: passes a `commit` function as the third argument. A `commit` that leaves nothing unsaved lets the guard leave without a prompt. One that leaves something unsaved leads to exactly one prompt.
  - `commit` is not called when the form is clean or the session is over.
  - `commit` is never called for `beforeunload`.
  - If the viewer stays, focus returns to the field that `commit` blurred. If they leave, focus is not restored.

## Relationships
- The file has no graph neighbors. It imports `useLeaveGuard` from `src/ui/composables/use-leave-guard.ts` (the code under test) and `useDialogStore` from the UI dialog module, but no dependency-graph links are recorded.
- It uses a real Pinia instance, stubs the dialog store's `confirm`, and mocks `vue-router`'s `onBeforeRouteLeave`.

## Notes
- The guard's return value is synchronous (`true`) when no prompt is needed and a promise when it asks. Tests use `expect(...).toBe(true)` in the first case and `.resolves` in the second.
- `registered.guard` is overwritten each time the composable runs. The `commit` tests start a second scope in their own `beforeEach`, so the guard they call is the latest registration, not the outer one.
- The `beforeunload` tests rely on a `nextTick` before dispatching, which suggests the listener is attached or removed in response to reactive changes.
- The `commit` tests use a real `<input>` attached to `document.body` so focus and blur behave like a browser.
>>>>>>> core
