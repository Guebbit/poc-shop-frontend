---
source: src/infrastructure/utils/use-blocking-error.ts
source_sha256: 718687aafab764a476afa7dba4441f3ce8638a2ea8d70efd8e2da558d252592f
context_sha256: 2432c1cab85807e82accd10ae11676fa13e38353152032c575375c1b001dd3e6
generated_at: 2026-12-14T10:04:36.656582+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-blocking-error.ts

## Purpose
A Vue composable holding the error state for a single blocked workflow (a failed save, delete, refund or lookup, or a lookup that returned nothing). It is the inline counterpart to toast-based error handling: the message stays next to the form or panel it blocked, and real failures are still reported to Faro. It lives in `infrastructure` rather than `ui/composables` because it touches observability, which the `ui` tier may not import (per the ESLint tier boundary rules).

## Key elements
- `useBlockingError()` — factory returning a fresh, independent error state each call.
- `UseBlockingErrorReturn` — the return type:
  - `message: Ref<string | undefined>` — current message; `undefined` before any failure or after `clear`.
  - `type: Ref<'error' | 'warning'>` — tone of the message (defaults to `'error'`). Read by `InlineErrorAlert` and meaningless while `message` is unset.
  - `report(error)` — sets `type` to `'error'`, sets `message` via `getErrorMessage(error)`, and calls `useObservabilityStore().captureException(error)` with the original value.
  - `warn(text)` — sets `type` to `'warning'` and `message` to the already-translated `text`. Nothing is sent to Faro.
  - `clear()` — resets `message` to `undefined`, typically before the next attempt.

## Relationships
- Pairs with `InlineErrorAlert` (`src/ui/molecules/`), which renders the message.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file does not import it or call it directly.

## Notes
- `report` is the only path that reaches the error monitor. `warn` is for expected absences, such as a lookup matching nothing.
- `report` and `warn` never reset `message` themselves. Callers must call `clear()` before retrying, or reset it on success.
- `docs/understand/request-flow.md` explains whether a call site should use this inline pairing or the toast one.
