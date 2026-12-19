---
source: tests/unit/ui/use-leave-guard.spec.ts
source_sha256: e5eedd3abe897272d005ef09070c4f5f8f097027c39c5eec4412ed61f3d08ea6
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:34:39.016267+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-leave-guard.spec.ts

## Purpose
Vitest unit tests for the `useLeaveGuard` composable (`src/ui/composables/use-leave-guard.ts`). They check that a dirty staff form asks for confirmation before a navigation discards its work, and stays silent when nothing would be lost: the form is clean, was just saved, or the session is already over.

## Key elements
- **`vi.mock('vue-router')`**: replaces `onBeforeRouteLeave` with a stub that stores the registered guard in a hoisted `registered.guard`. Tests call that guard directly.
- **Shared fixtures**: a `dirty` ref, plus `signedIn` and `answer` variables. A spy replaces `useDialogStore().confirm` and resolves to `answer`. Each test creates a fresh Pinia and an `effectScope`, and `afterEach` stops the scope so no listener outlives the test.
- **Top-level cases**:
  - A clean form leaves without a prompt.
  - A dirty form prompts. Declining resolves `false` and accepting resolves `true`.
  - Caller-supplied `title` and `confirmLabel` are passed to the dialog, and the default `cancelLabel` is kept.
  - `markSaved()` silences the prompt even while the form still reads dirty.
  - A saved form that goes clean and is then edited again prompts again.
  - A signed-out session leaves silently.
  - A `beforeunload` event is `defaultPrevented` only while the form is dirty and unsaved.
- **`with a commit step` block**: passes a `commit` callback as the third argument. The mock blurs a real focused input, as the real step does, and returns whether anything is still unsaved.
  - If `commit` reports nothing unsaved, the guard leaves without a prompt.
  - If it reports unsaved work, the guard prompts once.
  - `commit` is not called when the form is clean or the session is over.
  - `commit` is never called for `beforeunload`.
  - If the viewer stays, focus returns to the blurred field.
  - If the viewer leaves, focus is not restored.

## Relationships
This file has no graph neighbors. Its only interactions are through imports and mocks:
- Imports `useLeaveGuard` (the code under test), whose signature here is `(dirty, isSignedIn, commit?, wording?)` and whose return value exposes `markSaved`.
- Imports `useDialogStore` and stubs its `confirm` method.
- Mocks `vue-router`'s `onBeforeRouteLeave`.

## Notes
- The guard can return a plain `true` (synchronous) or a Promise. Silent cases are asserted with `toBe(true)`, and prompting cases with `resolves`.
- The tab-close tests dispatch real `beforeunload` events on the global object and check `defaultPrevented`.
- The `commit` tests attach a real `<input>` to `document.body` so focus behavior is real. The input is removed in `afterEach`.
