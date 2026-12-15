---
source: src/ui/composables/use-row-actions.ts
source_sha256: e8dbe32b39265c153b992534d18836bceebf94d3dc7c478ac5729adea1fb88ff
context_sha256: 2432c1cab85807e82accd10ae11676fa13e38353152032c575375c1b001dd3e6
generated_at: 2026-12-14T13:26:20.275150+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-row-actions.ts

## Purpose
Provides a single pipeline for the writes a list row offers (delete, restore, revoke, a status move). It clears the list's blocking alert, runs the write, toasts the success, optionally reloads, and routes any failure into that same alert. A confirmed variant asks the viewer first and runs nothing on a "no".

## Key elements
- `useRowActions(sink)`: composable that binds the pipeline to one list's blocking alert and returns `{ run, runConfirmed }`.
- `RowActionErrorSink`: `{ report, clear }` pair, which is the caller's `useBlockingError()`. `report` shows the failure in the alert. `clear` empties the alert before the next attempt.
- `RowActionRequest`: `{ action, success, afterwards? }`. `action` is the write, `success` is an already-translated toast, and `afterwards` runs after the toast (e.g. a reload when a filter may no longer match the row).
- `ConfirmedRowActionRequest`: extends `RowActionRequest` with `confirm` (the already-translated question) and an optional `link` (type taken from `DialogRequest['link']`).
- `run(request)`: calls `sink.clear()`, then runs `action`, shows the toast via `addMessage`, then runs `afterwards`. The returned promise always settles. Failures go to `sink.report` and are never rethrown.
- `runConfirmed(request)`: opens the dialog store's `confirm` with `color: 'error'` (plus `link` if given). It calls `run` only if the viewer accepts. It is wrapped in `singleFlight`, so a call made while an earlier one is still asking or writing does nothing and returns `undefined`.
- `UseRowActionsReturn`: the return type.

## Relationships
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file does not import it. Logging happens on the caller's side, inside the `report` implementation passed as the sink.
- Other imports (`useNotificationsStore` from `@guebbit/vue-toolkit` for the toast, plus the dialog store and `singleFlight` helper) are not among its graph neighbors.

## Notes
- The `ui` tier may not reach observability, per the `eslint.config.ts` tier rules. This is why the alert is injected as a `report`/`clear` pair rather than imported.
- `success` and `confirm` must already be translated, since the composable does no i18n.
- `run` is not single-flighted. Only `runConfirmed` is.
- The sink's `clear()` runs only when the write actually starts. If the viewer declines the confirmation, the alert is left untouched.
