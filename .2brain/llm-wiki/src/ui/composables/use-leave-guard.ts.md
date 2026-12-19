---
source: src/ui/composables/use-leave-guard.ts
source_sha256: ff81e1065d054507fc580e3e4be8fa520a283849357f8b9cf5cfd3e5d1d9958d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:55:41.060281+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-leave-guard.ts

## Purpose
A Vue composable that warns before a half-typed form is thrown away. In-app navigation asks through the shared confirm dialog, and a tab close or reload gets the browser's own prompt. It stays silent when nothing would be lost: the form is clean, it was just saved, or the viewer is no longer signed in (a forced sign-out is not a chosen leave).

## Key elements
- `useLeaveGuard(isDirty, isSignedIn, commit?, words?)` is the main export. It guards one form and returns `UseLeaveGuardReturn`.
  - `isDirty`: a readonly ref saying whether the form differs from its baseline. The doc names `useStructureFormValidation().isDirty` as the source.
  - `isSignedIn`: a getter supplied by the caller, because a design-system composable must not read the session itself.
  - `commit` (optional): called before an in-app leave prompt. It saves what it can and returns whether anything is still unsaved. Returning `false` lets the leave go ahead with no question. A tab close never calls it.
  - `words` (optional): overrides for the dialog text.
- `UseLeaveGuardReturn.markSaved()` should be called after a successful save. Create pages navigate away while the form still reads dirty, and that leave must not ask.
- `LeaveGuardWords` is the type for the optional `title`, `message`, `confirmLabel` and `cancelLabel` overrides. Any part left out falls back to the generic `generic.unsaved-changes-*` translations.
- `holdsWork()` is internal. It is true when the form is dirty, not marked saved, and the viewer is signed in.

## Relationships
- The dependency graph lists no neighbors for this file.
- It relies on external packages: `vue` (`ref`, `watch`, `nextTick`, `onScopeDispose`) and `vue-router` (`onBeforeRouteLeave`, which cancels the navigation when the guard returns `false`).

## Notes
- The `saved` flag resets to `false` once `isDirty` becomes false.
- When the user chooses to stay, the element that was focused before `commit` ran gets focus back after `nextTick`, if it is still connected. `commit` may blur the field, so the element is captured first.
- The `beforeunload` listener is added only while `holdsWork()` is true and removed otherwise. A permanent listener would keep the page out of Firefox's back/forward cache. The listener is also removed on scope dispose.
- The unload handler calls `preventDefault()` and sets `returnValue = ''`, because Chromium needs `returnValue` to show the prompt. This line carries an ESLint deprecation suppression. Browsers ignore custom text for this prompt.
- The composable must be called in a component setup context. It registers a router leave hook and a scope-dispose cleanup, and it uses the dialog store.
