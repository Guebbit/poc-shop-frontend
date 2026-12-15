---
source: src/ui/composables/use-leave-guard.ts
source_sha256: ff81e1065d054507fc580e3e4be8fa520a283849357f8b9cf5cfd3e5d1d9958d
context_sha256: 2206a4c5ab1c3ca7508ae220d5dbaece0ec2a76ef5722b29030dc2831a8ea2c6
generated_at: 2026-12-14T13:25:28.419177+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-leave-guard.ts

## Purpose
Vue composable that warns before a half-typed form (one that creates or edits a lasting record) is discarded. In-app navigation asks through the shared confirm dialog, and a tab close or reload gets the browser's own prompt. It stays silent when nothing would be lost: the form is clean, it was just saved, or the viewer is no longer signed in (a forced sign-out is not a choice to leave).

## Key elements
- `useLeaveGuard(isDirty, isSignedIn, commit?, words?)` is the composable.
  - `isDirty` is a readonly ref for whether the form differs from its baseline (the doc names `useStructureFormValidation().isDirty`).
  - `isSignedIn` is a getter supplied by the caller, because a design-system composable must not read the session itself.
  - `commit` is optional. It is called before an in-app leave asks. It saves what it can and returns whether anything is still unsaved, and `false` means leave without a question. A tab close never calls it.
  - `words` optionally overrides the dialog text.
- `UseLeaveGuardReturn` is the return type. Its only member is `markSaved()`. Call it after a successful save, since create pages navigate away while the form still reads dirty. The saved flag is cleared again once the form reads clean.
- `LeaveGuardWords` holds the optional `title`, `message`, `confirmLabel` and `cancelLabel`. Any part left out falls back to the `generic.unsaved-changes-*` translations. An example use is one-time backup codes that were never kept.
- `holdsWork()` is an internal check: `isDirty && !saved && isSignedIn()`.

## Relationships
- `src/ui/dialog.ts`: `useDialogStore().confirm(...)` shows the in-app leave question. It is called with `color: 'warning'` and returns a promise of whether to leave.
- `docs/reference/tests.md`: the file's content shows no direct interaction with it. Presumably it is related only through the test documentation.
- It also uses `onBeforeRouteLeave` from `vue-router` and `translate` from `@/i18n`.

## Notes
- The route-leave guard returns `true` to allow the leave and a promise of the user's choice otherwise.
- The focused element is captured before `commit` runs, because `commit` blurs it. If the user chooses to stay, focus is restored after `nextTick`, provided the element is still connected.
- The `beforeunload` listener is registered only while `holdsWork()` is true. A permanent listener would keep the page out of the browser's back/forward cache (Firefox). It is also removed on scope disposal.
- The handler sets `event.returnValue = ''` as well as calling `preventDefault()`, because Chromium needs `returnValue` to show the prompt. This is why an ESLint deprecation rule is disabled on that line. Browsers ignore custom text in this prompt.
