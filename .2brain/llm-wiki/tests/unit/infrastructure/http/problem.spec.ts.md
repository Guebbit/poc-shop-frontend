---
source: tests/unit/infrastructure/http/problem.spec.ts
generated_at: 2026-12-19T12:20:28.947723+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/problem.spec.ts

## Purpose
Vitest unit tests for the two helpers in `src/infrastructure/http/problem.ts` (imported as `@/infrastructure/http/problem.ts`) that handle problem details the client did not parse itself. `readProblemBody` reads a refusal that axios delivered as text or a Blob (a `responseType` that skips axios's JSON parse). `syntheticProblem` builds a problem when nothing answered.

## Key elements
- `TOO_LARGE`: a 422 problem built with `aProblem`, carrying one error with code `ORDER_EXPORT_TOO_LARGE`. It is the shared fixture for the `readProblemBody` cases.
- `PROBLEM_HEADERS`: a `content-type` of `application/problem+json; charset=utf-8`.
- `describe('readProblemBody')` cases:
  - Text data containing a JSON problem is parsed to an equal object.
  - A Blob of type `application/problem+json` is parsed to an equal object.
  - A `text/csv` Blob with a `text/csv` header is returned as the same Blob (`toBe`). A file is never treated as a problem.
  - Text that has the problem content-type but is not valid JSON (`'not json'`) is returned unchanged.
  - An already-parsed object is returned by identity (`toBe`).
- `describe('syntheticProblem')`: `syntheticProblem(0, 'Network Error', 'TIMEOUT', 'Timed out')` equals `{ type: 'about:blank', title: 'Network Error', status: 0, detail: 'Timed out', errors: [{ code: 'TIMEOUT', message: 'Timed out' }] }`. The single error item's message is also the `detail`.

## Relationships
- Uses `aProblem(status, errors)` from `tests/support/unit/fixtures.ts` to build the `TOO_LARGE` problem.
- Also imports and tests `readProblemBody` and `syntheticProblem` from `@/infrastructure/http/problem.ts`. That module is not among this file's graph neighbors.

## Notes
- `readProblemBody` takes an object with `data` and `headers`. It returns a Promise, so the tests return the promise chain instead of using `async`/`await`.
- Content-type decides whether a Blob is read as a problem. The problem-typed Blob is parsed and the CSV Blob is not.
- The tests don't cover other content types or Blobs whose content isn't valid JSON.
