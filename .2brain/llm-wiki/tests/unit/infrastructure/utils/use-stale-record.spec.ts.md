---
source: tests/unit/infrastructure/utils/use-stale-record.spec.ts
source_sha256: 43fb0e1fb7ee18316d3b8de1aa4995b1d6ea724b32a56e3d5e80ab72cdf3e707
context_sha256: 60e89e60e846750cf5595663650392ffbc337b0f4ee259b49ab2b358d76dfdf3
generated_at: 2026-12-19T12:25:04.840985+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-stale-record.spec.ts

## Purpose
Unit tests for the `useStaleRecord` composable (`src/infrastructure/utils/use-stale-record.ts`). The composable is what an edit form uses to handle an HTTP 412 (stale record). It recognises the 412, shows a warning, and offers a reload that clears the warning and re-reads the record. It leaves any other error to the caller.

## Key elements
- **`rejection(status)`**: builds a reject envelope for a status via `aProblem(status, [{ code: 'STUB_ERROR', message: 'nope' }])`. It stands in for what `onResponseReject` produces.
- **`makeBlocking()`**: a fake blocking-error object with `warn` and `clear` as `vi.fn()` spies.
- **`vi.mock('@/i18n', ...)`**: replaces `translate` with `key => 't:' + key`, so tests can assert on translated copy.
- **Test cases** (all in `describe('useStaleRecord')`):
  - A 412 returns `true` from `handle`, calls `blocking.warn('t:generic.error-stale-record')`, and sets `isStale.value` to `true`.
  - Statuses 409, 422, 500 and 0 return `false`, never call `warn`, and leave `isStale` `false`.
  - Non-envelope rejections (`new Error('boom')`, `undefined`) return `false`.
  - `reloadLatest()` calls `blocking.clear` before the reload callback, resolves with the reload's result (`'fresh'`), and resets `isStale` to `false`.
  - `clear()` resets `isStale` without calling the reload callback.

## Relationships
- Imports `aProblem` from `tests/support/unit/fixtures.ts` to build the problem/rejection objects passed to `handle`.
- The composable's other collaborators are test doubles defined in this file: a hand-made blocking-error spy pair, a reload function that is a trivial promise or a spy, and a mocked `@/i18n`.

## Notes
- Call order is asserted explicitly. The `order` array records that `clear` runs before `reload`.
- Status `0` is included in the non-412 cases, presumably covering a failure with no HTTP response. The file does not say what it represents.
