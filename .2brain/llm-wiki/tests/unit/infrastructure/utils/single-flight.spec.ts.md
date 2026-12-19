---
source: tests/unit/infrastructure/utils/single-flight.spec.ts
source_sha256: 2055cd10c2792a48ac0b7f7f6709b9c915a8dc0bf82fcb5b9ea6b50c59e3df77
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:23:38.828371+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/single-flight.spec.ts

## Purpose
Vitest unit tests for `singleFlight` (from `src/infrastructure/utils/single-flight.ts`). The helper wraps an action so that a second call made while the first is still running is dropped. These tests pin down that behavior, including how the guard is released.

## Key elements
- `noop`: a placeholder `() => undefined` that the first test reassigns to the promise-resolving `finish` callback once the action starts.
- Test 1, "drops a call made while the first is unsettled": the action returns a pending promise. A second `guarded('b')` call returns `undefined`. The first call still resolves to `'a'`, so the arguments are passed through. The action runs only once.
- Test 2, "lets the next call through once the first settled, even when it failed": the first call rejects with `'boom'`. The next call then runs and resolves to `'ok'`.
- Test 3, "frees the guard when the action had nothing to run": the action returns `undefined` on the first call. The wrapper also returns `undefined` and does not stay locked. The next call runs and resolves to `'ran'`.

## Relationships
It has no dependency-graph neighbors. It imports `singleFlight` from the module under test, and `describe`, `expect`, `it` and `vi` from vitest.

## Notes
- The tests show the following contract. A dropped call returns `undefined`. An action may return `undefined` or a promise. The guard is released after the promise settles, whether it resolves or rejects.
- `vi.fn` is used to count calls and to script rejected, resolved and `undefined` return values.
