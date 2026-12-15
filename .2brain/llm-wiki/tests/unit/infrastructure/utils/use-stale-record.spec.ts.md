---
source: tests/unit/infrastructure/utils/use-stale-record.spec.ts
generated_at: 2026-12-14T14:53:21.837793+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-stale-record.spec.ts

## Purpose
Vitest unit spec for the `useStaleRecord` composable (`src/infrastructure/utils/use-stale-record.ts`, imported via the `@/infrastructure/utils/use-stale-record.ts` alias). It pins down how an edit form reacts to an HTTP 412 (stale record): recognise it, show a warning, and offer a reload. Any other rejection is left untouched for the caller to handle.

## Key elements
- **`vi.mock('@/i18n')`**: stubs `translate` to return `t:<key>`, so the warning copy can be asserted as `t:generic.error-stale-record`.
- **`rejection(status)`**: builds a reject envelope via `aProblem(status, [{ code: 'STUB_ERROR', message: 'nope' }])`, mimicking what `onResponseReject` produces.
- **`makeBlocking()`**: a fake blocking-error object with `warn` and `clear` as `vi.fn()` mocks.
- **Test cases** (all call `useStaleRecord(blocking, reload)`):
  - A 412 makes `handle()` return `true`, calls `blocking.warn` with the translated message, and sets `isStale.value` to `true`.
  - Statuses 409, 422, 500 and 0 (via `it.each`) make `handle()` return `false`, with no warning and `isStale` still `false`.
  - A non-envelope rejection (`Error`, `undefined`) makes `handle()` return `false`.
  - `reloadLatest()` calls `blocking.clear` first, then the reload function. It resolves with the reload result (`'fresh'`) and leaves `isStale` `false`. The test checks the order with a recorded array.
  - `clear()` resets `isStale` to `false` without calling reload.

## Relationships
- Imports `aProblem` from `tests/support/unit/fixtures.ts` to construct the problem/rejection envelopes for each status.
- Tests `useStaleRecord`, which takes a blocking-error handler and a reload function. It exposes `handle`, `isStale`, `reloadLatest` and `clear`.

## Notes
- Status `0` is included among the "not a 412" cases.
- The ordering assertion matters: the warning must be cleared before the record is re-read.
