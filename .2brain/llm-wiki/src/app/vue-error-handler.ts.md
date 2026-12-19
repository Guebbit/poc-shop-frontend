---
source: src/app/vue-error-handler.ts
source_sha256: bf26f3dacf9c7a43c147c3de18655f83577cb0019b1bfd10b2c5621dbf9cebe7
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:00:54.523699+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/vue-error-handler.ts

## Purpose
Implements Vue's `app.config.errorHandler`, the last resort for errors thrown by a component's render, setup or watcher that nothing downstream catches. It logs the error, reports it to Faro, and shows the visitor a generic error notification, so the user doesn't get a blank page with only a developer-facing stack trace. Per the file's doc comment, it is wired in from `main.ts`.

## Key elements
- `handleUncaughtVueError(error, instance, info): void` is the only export. It matches Vue's error-handler signature.
  - `error` is `unknown`, because components can throw anything.
  - `instance` is unused. Faro gets the error itself, not the component it came from.
  - `info` is Vue's description of the lifecycle hook (e.g. "render function"). It goes into the log line.
- The handler's steps:
  1. Calls `logger.error('[Vue]', info, error)`.
  2. Calls `useObservabilityStore().captureException(...)`. A non-`Error` value is wrapped with `new Error(String(error))`.
  3. Calls `useNotificationsStore().addMessage(translate(GENERIC_ERROR_KEY))`.

## Relationships
The dependency graph lists no neighbors, so there are no tracked interactions with other files in the graph. The file imports `useNotificationsStore` from `@guebbit/vue-toolkit` and `translate` from `@/i18n`, plus the observability store, logger and error-message key modules, but none of these are graph neighbors.

## Notes
- The capture and notify calls sit in a `try/catch` that swallows any failure. The stores may not be initialised yet, for example if an error is thrown during bootstrap before `setActivePinia` runs. Reporting must not throw a second error that replaces the original. The `catch` is empty, and an ESLint `no-restricted-syntax` disable explains why.
- The `logger.error` call comes before the `try`, so the error is always logged even when reporting fails.
