---
source: tests/unit/infrastructure/utils/single-flight.spec.ts
source_sha256: 2055cd10c2792a48ac0b7f7f6709b9c915a8dc0bf82fcb5b9ea6b50c59e3df77
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:51:47.936919+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/single-flight.spec.ts

## Purpose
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
