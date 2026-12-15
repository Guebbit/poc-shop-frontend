---
source: tests/unit/scripts/e2e/problem-stub.spec.ts
source_sha256: 3fc8e1742eb452a3a88f6428a2f61550dea7d641b1eab22426de95aacd612a33
context_sha256: 3cf5d3a8665c4490539c65b993ef44916f0887f599fd9e6d1be4c748fb26a6d9
generated_at: 2026-12-14T15:00:32.945859+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/problem-stub.spec.ts

## Purpose
A Vitest unit test that guards the Cypress stub builder `rejectEnvelope`. It checks that the stub's response body stays assignable to the generated `Problem` contract type and that it is served with the refusal media type the client expects.

## Key elements
- `describe('rejectEnvelope')` has a single test, "builds problem details of the contract, served as application/problem+json".
- The test calls `rejectEnvelope(422, 'VALIDATION_ERROR', 'Not an email')`.
- `const body: Problem = response.body;` is a compile-time check. If `Problem` adds or requires a member the stub doesn't provide, type-checking fails.
- Runtime assertions:
  - `statusCode` is `422`.
  - `headers['content-type']` equals `PROBLEM_MEDIA_TYPE`.
  - The body deep-equals:
    ```
    {
      type: 'about:blank',
      title: 'Unprocessable Content',
      status: 422,
      detail: 'Not an email',
      errors: [{ code: 'VALIDATION_ERROR', message: 'Not an email' }]
    }
    ```

## Relationships
- Imports `PROBLEM_MEDIA_TYPE` and `rejectEnvelope` from `tests/support/problem-stub.ts`, the code under test.
- Imports the `Problem` type from `@types` (the generated contract type) for the assignability check.

## Notes
- The type annotation is itself part of the test. Type-checking must cover this file for the contract check to take effect, as well as running Vitest.
- The test pins `title` to the standard reason phrase for 422, "Unprocessable Content", and `type` to `about:blank`.
