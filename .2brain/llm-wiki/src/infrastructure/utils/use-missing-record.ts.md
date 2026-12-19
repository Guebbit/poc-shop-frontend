---
source: src/infrastructure/utils/use-missing-record.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:04:57.782518+00:00
=======
source_sha256: 6638a29360f4de5a1eccb334bbb72f06cd38106865c4879dbc66cc460a4be9ab
context_sha256: 2432c1cab85807e82accd10ae11676fa13e38353152032c575375c1b001dd3e6
generated_at: 2026-12-19T06:10:24.388679+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-missing-record.ts

## Purpose
<<<<<<< HEAD
A composable for record detail pages that decides what to do when the API reports a record as missing or forbidden. A 404 or 403 redirects the visitor to the shell's Error page, instead of leaving the page stuck on loading placeholders. Any other failure is shown as an ambient toast.

## Key elements
- `useMissingRecord()`: the only export. It returns an `(error: unknown) => void` handler, meant for a record page's `watch*` `onError` and for the `catch` of a forced refetch.
  - It calls `useRouter()` and `useNotificationsStore()` (from `@guebbit/vue-toolkit`) once, when the composable is set up.
  - It checks the error against 404 and 403 using `absentIs` from `src/infrastructure/utils/errors.ts`.
  - On a 404 or 403, it calls `router.replace` to the `Error` route. The params are the current `locale` (as a string), the `status`, and a message key.
  - On any other error, it calls `notifyErrorMessages(addMessage, error)` and returns.
- `NOT_FOUND_MESSAGE` (`'error-page.not-found'`): the Error page message for a 404. It is a module constant and is not exported.
- `FORBIDDEN_MESSAGE` (`'navigation.error-forbidden'`): the Error page message for a 403. It is also not exported.

## Relationships
- `src/infrastructure/utils/logger.ts` has no visible interaction in this file. Its code does not import or call it. Any logging would happen indirectly, and the file's docs only say non-missing errors are "toasted and reported" via `notifyErrorMessages`.
- It also depends on `absentIs` and `notifyErrorMessages` from `src/infrastructure/utils/errors.ts`, on `vue-router`, and on the notifications store from `@guebbit/vue-toolkit`.

## Notes
- It uses `router.replace` rather than `push`, so Back does not return to the dead page.
- The `void router.replace(...)` call is intentionally not awaited. The inline comment says vue-router reports a failed navigation through `router.onError` (`src/app/router/index.ts`).
- The message keys are limited to known `error-page.*` keys. The doc comment points to `src/app/utils/error-messages.ts` for why.
- `useMissingRecord` calls composables (`useRouter`, `useNotificationsStore`), so call it during component setup, not inside the returned handler.
=======
A composable for record (detail) pages. It decides what happens when the API reports that a record is missing or off-limits. A 404 or 403 redirects the visitor to the shell's `Error` page, so the page isn't stuck on its loading placeholders. Any other failure stays an ambient toast.

## Key elements
- `useMissingRecord()` is the only export. It returns an `(error: unknown) => void` handler. Page code passes it as the `onError` of a `watch*` call, or uses it in the `catch` of a forced refetch.
  - It checks the error against 404 and 403 with `absentIs`.
  - For any other error, it calls `notifyErrorMessages(addMessage, error)` and returns.
  - For 404 or 403, it calls `router.replace` to the `Error` route. The params are the current route's `locale` (as a string), the `status`, and a message key.
- `NOT_FOUND_MESSAGE` is `'error-page.not-found'`, used for 404.
- `FORBIDDEN_MESSAGE` is `'navigation.error-forbidden'`, used for 403.

## Relationships
- The graph lists `src/infrastructure/utils/logger.ts` as a neighbor. This file doesn't import it or call it directly. The doc comment says non-redirect errors are "toasted and reported", but the file doesn't show how the reporting happens.
- Beyond that, it depends on `vue-router` (`useRouter`) and `@guebbit/vue-toolkit` (`useNotificationsStore`), plus the error helpers `absentIs` and `notifyErrorMessages`.

## Notes
- `router.replace` is used rather than `push`, so Back doesn't return to the dead page.
- The redirect is deliberately fire-and-forget (`void`, with an eslint disable). A failed navigation is reported through the router's own error handling.
- `locale` is read from the current route's params, so the handler assumes the route has a `locale` param.
- The handler calls `useRouter()` and `useNotificationsStore()` when the composable runs. Call `useMissingRecord()` during component setup, not inside the handler.
- The `error-page.*` message keys are restricted to known keys elsewhere in the app.
>>>>>>> core
