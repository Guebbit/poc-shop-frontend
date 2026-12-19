---
source: tests/unit/infrastructure/utils/single-flight.spec.ts
<<<<<<< HEAD
source_sha256: 2055cd10c2792a48ac0b7f7f6709b9c915a8dc0bf82fcb5b9ea6b50c59e3df77
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:51:47.936919+00:00
=======
generated_at: 2026-12-19T06:41:11.629855+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/single-flight.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `singleFlight`, a guard from `src/infrastructure/utils/single-flight.ts`. The guard drops a second call made while the first is still running. The spec pins down when a call is dropped and when the guard is freed.

## Key elements
- **`noop`**: a placeholder `() => undefined`. It is the initial value of the `finish` callback, which the test replaces once the action starts.
- **Test: drops a call while the first is unsettled**
  - Wraps an action that returns a manually resolved promise.
  - A second call made during the first returns `undefined`.
  - Arguments are passed through to the action, and the first call resolves with the action's value (`'a'`).
  - The action is called exactly once.
- **Test: frees the guard after settling, even on failure**
  - The first call rejects with `boom`, and the guarded call propagates that rejection.
  - The next call then runs and resolves with `'ok'`.
- **Test: frees the guard when the action had nothing to run**
  - If the action returns `undefined` rather than a promise, the guarded call also returns `undefined`.
  - The next call is not blocked and resolves with `'ran'`.

## Relationships
The spec has no graph neighbors. It only imports `singleFlight`, the function under test, and Vitest's `describe`, `expect`, `it` and `vi`.

## Notes
- The contract implied by the tests is that the guard is released on resolve, on reject, and when the action returns `undefined`.
- A dropped call returns `undefined`, not a promise. Callers of a guarded action must therefore handle an `undefined` result.
=======
Vitest unit tests for `singleFlight`, imported via the `@/infrastructure/utils/single-flight.ts` path alias. The tests pin down its guard behavior: while a call is still running, further calls are dropped (the "second press" case).

## Key elements
- `noop`: a placeholder function that gives the `finish` variable an initial value. The first test replaces it once the action starts.
- Test 1, "drops a call made while the first is unsettled…":
  - The wrapped action returns a promise that stays pending until the test calls `finish()`.
  - A second call made in the meantime returns `undefined`.
  - The first call still resolves with its own argument (`'a'`).
  - The action runs exactly once.
- Test 2, "lets the next call through once the first settled, even when it failed": the first call rejects with `boom` and the next call resolves with `'ok'`. So a rejection releases the guard.
- Test 3, "frees the guard when the action had nothing to run": the action returns `undefined` on its first call, and `guarded()` returns `undefined`. The next call then runs and resolves with `'ran'`.

## Relationships
The file imports only `singleFlight` from the module under test (the `@/infrastructure/utils/single-flight.ts` alias path) and `describe`, `expect`, `it` and `vi` from `vitest`. It has no other graph neighbors.

## Notes
- The wrapped action may return a promise or `undefined`, as the third test's `Promise<string> | undefined` typing shows.
- Dropped calls return `undefined`, not a rejected or shared promise.
- Arguments are passed through to the action.
>>>>>>> core
