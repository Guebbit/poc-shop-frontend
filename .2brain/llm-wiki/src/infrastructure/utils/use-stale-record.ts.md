---
source: src/infrastructure/utils/use-stale-record.ts
source_sha256: 36abc9dafeb4aeac2b2b42191caced83ea33af7d36d637d0058aa67d0afb52b5
context_sha256: 2432c1cab85807e82accd10ae11676fa13e38353152032c575375c1b001dd3e6
generated_at: 2026-12-14T10:05:12.601149+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-stale-record.ts

## Purpose
A Vue composable that handles what an edit form should do when its save is rejected with HTTP 412 (the record changed on the server since it was loaded). It shows a warning rather than a failure, offers a "reload latest" action, and never resends the stale edit automatically.

## Key elements
- **`useStaleRecord(blocking, reload)`**: the composable. `blocking` is the form's own `useBlockingError()`, narrowed to `warn` and `clear`. `reload` re-reads the record and resolves once the form shows the new copy.
- **`UseStaleRecordReturn`**: the return type, with these members:
  - **`isStale`**: a `Ref<boolean>` that is true when the last save was refused with a 412. It drives the "reload latest" button.
  - **`handle(error)`**: meant to be called first in a save's `.catch`. If `isPreconditionFailed(error)` is true, it sets `isStale`, shows the translated `generic.error-stale-record` warning and returns `true`, so the caller stops. Otherwise it returns `false` and the caller handles the error itself.
  - **`reloadLatest()`**: clears `isStale` and the blocking message, then calls `reload()` and returns its promise. Per the docs, this also refreshes the `ETag` the next save sends.
  - **`clear()`**: resets `isStale` only, typically just before the workflow's next attempt. It does not clear the blocking message.

## Relationships
- `src/infrastructure/utils/logger.ts` is listed as a graph neighbor, but this file does not import or use it, so there is no direct interaction.

## Notes
- `clear()` and `reloadLatest()` differ: `reloadLatest()` also clears the blocking message and triggers a re-read, while `clear()` only resets the flag.
- `handle` treats a 412 as a warning, not an error, because the request itself was valid and the record moved.
- Beyond the graph neighbors, the file relies on `isPreconditionFailed` (from `errors.ts`), the `UseBlockingErrorReturn` type (from `use-blocking-error.ts`) and `translate` (from `@/i18n`). Its module doc says it pairs with the transport's `etag.ts`, which sent the `If-Match` header.
