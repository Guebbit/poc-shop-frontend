---
source: tests/unit/infrastructure/http/single-flight.spec.ts
<<<<<<< HEAD
source_sha256: 401bded65376e8f25958121436d6ff87a66845d3f3f038b165334711b1c5d032
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:47:38.054706+00:00
=======
generated_at: 2026-12-19T06:39:01.407615+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/single-flight.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `singleFlight()`, the unit under test. They verify that overlapping callers share one in-flight promise, and that a call after settlement starts a new attempt. The module doc says the session credential's `onUnauthorized` and a step-up flow rely on this behavior to de-duplicate recovery from a 401.

## Key elements
- **`shares one in-flight promise between callers that overlap`**: calls the wrapped function twice before the first resolves. It asserts the `start` mock ran once and both callers got `'ok'`.
- **`starts a genuinely new attempt once the previous one has settled`**: awaits one call, then calls again. It asserts `start` ran twice.
- **`starts a new attempt after a failed one`**: the first attempt rejects with `Error('nope')` and the second resolves `'ok'`. It asserts the rejection does not block later calls and that `attempt` ends at 2.

## Relationships
- Imports `singleFlight` via the `@/infrastructure/http/single-flight` path alias. This is the only unit under test.
- The module doc mentions the session credential's `onUnauthorized` and a step-up flow as consumers of this behavior. This file does not import them.
- No other graph neighbors.

## Notes
- The tests return promises instead of using `async`/`await`.
- The second test wraps its body in `Promise.resolve().then(...)`.
=======
Vitest unit tests for `singleFlight()`. They check that concurrent callers share one in-flight promise and that a call made after settlement starts a new attempt. According to the file's header comment, the session credential's `onUnauthorized` and `step-up.ts` both rely on this behavior to de-duplicate recovery from a 401.

## Key elements
- **`singleFlight` test suite** with three cases:
  - **Overlapping callers share one promise:** `start` is called once for two simultaneous calls, and both callers resolve to `'ok'`.
  - **New attempt after settlement:** after a successful call resolves, a second call invokes `start` again (2 calls in total).
  - **New attempt after failure:** the first attempt rejects with `Error('nope')`, and a later call starts a fresh attempt that resolves to `'ok'`. A rejection does not leave the wrapper stuck.

## Relationships
- This file has no graph neighbors. It imports `singleFlight` from `@/infrastructure/http/single-flight.ts` (the module under test) and otherwise depends only on `vitest`.
- The header comment mentions the session credential's `onUnauthorized` and `step-up.ts` as consumers of this behavior. The file doesn't import them.

## Notes
- The tests return promises instead of using `async/await`.
- The tests use `vi.fn` for the `start` function and count its calls to detect sharing.
>>>>>>> core
