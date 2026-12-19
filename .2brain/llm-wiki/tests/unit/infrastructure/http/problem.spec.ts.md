---
source: tests/unit/infrastructure/http/problem.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:47:13.149313+00:00
=======
generated_at: 2026-12-19T06:38:34.755067+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/problem.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `readProblemBody` and `syntheticProblem` from `src/infrastructure/http/problem.ts` (imported through the `@/infrastructure/http/problem.ts` alias). Together these cover how the HTTP client handles problem details it did not parse itself. `readProblemBody` reads a refusal that axios returned as text or a Blob, which happens when a `responseType` skips axios's JSON parse. `syntheticProblem` builds a problem when no server answered.

## Key elements
- `TOO_LARGE`: a shared fixture built with `aProblem(422, [{ code: 'ORDER_EXPORT_TOO_LARGE', message: 'Too many rows' }])`. It represents an orders export refused for exceeding the cap.
- `PROBLEM_HEADERS`: a `content-type` header of `application/problem+json; charset=utf-8`.
- `describe('readProblemBody')` has five cases. All call `readProblemBody({ data, headers })` and assert on the resolved value:
  - A JSON string is parsed into the problem.
  - A `Blob` of type `application/problem+json` is parsed into the problem.
  - A `text/csv` Blob is returned as the same Blob instance, so files are left alone.
  - Text that claims to be a problem but is not valid JSON (`'not json'`) comes back unchanged.
  - An already-parsed object is returned as the same reference.
- `describe('syntheticProblem')` has one case. `syntheticProblem(0, 'Network Error', 'TIMEOUT', 'Timed out')` should equal:
  ```
  { type: 'about:blank', title: 'Network Error', status: 0, detail: 'Timed out',
    errors: [{ code: 'TIMEOUT', message: 'Timed out' }] }
  ```
  The single error item's message is also the `detail`.

## Relationships
- Imports `aProblem` from `tests/support/unit/fixtures.ts` to build the `TOO_LARGE` problem fixture.
- Tests the `readProblemBody` and `syntheticProblem` exports of `src/infrastructure/http/problem.ts`. That module is not shown here.

## Notes
- `readProblemBody` returns a promise, so each test returns the promise chain to vitest instead of using `async`/`await`.
- The tests use `toBe` for the pass-through cases (Blob, unparseable text, parsed object). This asserts that the original input is returned and not a copy.
=======
Vitest unit tests for `readProblemBody` and `syntheticProblem` from the `problem.ts` module under `infrastructure/http` (imported as `@/infrastructure/http/problem.ts`). Together these cover how the HTTP client handles problem details it did not parse itself. `readProblemBody` handles refusals that axios delivered as text or a Blob, which happens when a `responseType` skips axios's JSON parse. `syntheticProblem` builds a problem when no server response arrived.

## Key elements
- `TOO_LARGE`: a fixture built with `aProblem(422, [...])`. It is a 422 refusal with the error code `ORDER_EXPORT_TOO_LARGE`, modelling an orders export over the cap.
- `PROBLEM_HEADERS`: a `content-type` header of `application/problem+json; charset=utf-8`.
- `describe('readProblemBody')` checks that:
  - A JSON string body is parsed into the problem.
  - A `Blob` of type `application/problem+json` is parsed into the problem.
  - A `text/csv` Blob with a `text/csv` content-type is returned as the same Blob instance (`toBe`). Files are never read as problems.
  - Text with a problem content-type that isn't valid JSON is returned unchanged as the original string.
  - An already-parsed object is returned as the same reference.
- `describe('syntheticProblem')` checks that `syntheticProblem(0, 'Network Error', 'TIMEOUT', 'Timed out')` returns:
  - `type: 'about:blank'`, `title: 'Network Error'`, `status: 0` and `detail: 'Timed out'`.
  - A single `errors` item, `{ code: 'TIMEOUT', message: 'Timed out' }`. The message duplicates `detail`.

## Relationships
- Imports `aProblem` from `tests/support/unit/fixtures.ts` to build the `TOO_LARGE` problem body.

## Notes
- `readProblemBody` takes an axios-response-like object with `data` and `headers`, and returns a Promise. The tests return the promise chains rather than using `async`/`await`.
- The pass-through cases (CSV Blob, non-JSON text, parsed object) assert identity, not just equality.
>>>>>>> core
