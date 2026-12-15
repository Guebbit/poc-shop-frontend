---
source: src/app/vue-error-handler.ts
source_sha256: bf26f3dacf9c7a43c147c3de18655f83577cb0019b1bfd10b2c5621dbf9cebe7
context_sha256: e093a87859ab55ede77ae95f652bd94a7aa44344b83a730a2f2bd16bb5c7963c
generated_at: 2026-12-14T09:54:54.683050+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/vue-error-handler.ts

## Purpose
Provides the Vue app's last-resort error handler, intended to be wired as `app.config.errorHandler` in `main.ts`. When a component's render, setup, or watcher throws and nothing downstream catches it, this handler logs the error, reports it to Faro, and shows the visitor a generic error notification instead of leaving a blank page.

## Key elements
- **`handleUncaughtVueError(error, instance, info)`** — the only export, matching Vue's `errorHandler` signature.
  - Logs via `logger.error('[Vue]', info, error)`, where `info` is Vue's description of the lifecycle hook that failed.
  - Calls `useObservabilityStore().captureException(...)`. A non-`Error` value is wrapped with `new Error(String(error))`.
  - Calls `useNotificationsStore().addMessage(translate(GENERIC_ERROR_KEY))` to notify the visitor.
  - `instance` is accepted but unused; Faro receives only the error, not the component.

## Relationships
- `scripts/audit/silent-failures/SKILL.md` is a graph neighbor. The file's content shows no direct interaction with it. The link is likely thematic, since this handler surfaces otherwise-silent failures.

## Notes
- The store calls are wrapped in a `try`/`catch` that deliberately swallows errors. An error thrown during bootstrap, before `setActivePinia` runs, may find the stores uninitialised. Reporting must not throw a second error that masks the original.
- The log line runs before the `try` block, so the error is logged even when reporting and notification both fail.
- The `catch` does nothing, so if the stores aren't ready, the visitor sees no notification.
- The `no-restricted-syntax` ESLint rule is disabled on the `try` with a justification comment.
