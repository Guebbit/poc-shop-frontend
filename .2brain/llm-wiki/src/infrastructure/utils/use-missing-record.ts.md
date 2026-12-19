---
source: src/infrastructure/utils/use-missing-record.ts
source_sha256: 6638a29360f4de5a1eccb334bbb72f06cd38106865c4879dbc66cc460a4be9ab
context_sha256: 2432c1cab85807e82accd10ae11676fa13e38353152032c575375c1b001dd3e6
generated_at: 2026-12-19T11:05:59.554466+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-missing-record.ts

## Purpose
A composable for record (detail) pages that decides what happens when the API reports a record as missing or forbidden. A 404 or 403 redirects the visitor to the shell's Error page, so the page does not stay on its loading placeholders indefinitely. Any other failure is shown as an ambient toast.

## Key elements
- `useMissingRecord()` is the only export. It returns an `(error: unknown) => void` handler, meant to be passed as the `onError` of a page's `watch*` call and to the `catch` of a forced refetch.
  - It finds the first of `404` and `403` for which `absentIs(error, candidate)` is true.
  - If neither matches, it calls `notifyErrorMessages(addMessage, error)` and returns.
  - If one matches, it calls `router.replace` with route name `Error` and these params: `locale` (taken from the current route's params and converted with `String`), `status`, and `message`.
- `NOT_FOUND_MESSAGE` (`'error-page.not-found'`) is the message used for 404. It is a key in the `error-page.*` namespace.
- `FORBIDDEN_MESSAGE` (`'navigation.error-forbidden'`) is the message used for 403.

## Relationships
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file does not import it or call it directly. The file's doc comment says non-absent errors are "toasted and reported", but this file's code does not show how the reporting happens.
- The file's other dependencies are the external packages `vue-router` (`useRouter`) and `@guebbit/vue-toolkit` (`useNotificationsStore`, whose `addMessage` is passed to `notifyErrorMessages`), plus the `absentIs` and `notifyErrorMessages` helpers it imports.

## Notes
- `router.replace` is used instead of `push`, so Back does not return to the dead page.
- The navigation promise is deliberately discarded with `void`. An ESLint no-floating-promises disable comment explains that vue-router reports failed navigations through its own error handler.
- The composable must be called in a setup context, because it calls `useRouter` and `useNotificationsStore`.
- The locale is read from the current route's params when the error occurs, not when the composable is created.
- A comment notes that the Error page only accepts known message keys.
