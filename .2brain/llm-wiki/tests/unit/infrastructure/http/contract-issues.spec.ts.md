---
source: tests/unit/infrastructure/http/contract-issues.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:44:29.812266+00:00
=======
source_sha256: 0af6b858975fe1d310556cb3668ef02e67e0b9d148f2dccf884a0ae94b9b01a6
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T06:37:01.502571+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/contract-issues.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for `formatContractIssues`, which produces the single-line-per-issue format used by every `[contract]` diagnostic (response, request and SSE-frame checks). The format is meant to be grep-able and identical wherever a payload drifts from its schema.

## Key elements
- `describe('formatContractIssues')` has two tests, both built from real Zod `safeParse` failures:
  - **Dotted paths:** for `{ id: 1, user: { age: 'x' } }` against a nested schema, each issue is on its own line, indented with two spaces and prefixed with `- `. The path is dotted, e.g. `user.age`, and is followed by the Zod message. Lines are joined with `\n`.
  - **Root issues:** an issue on the value itself, with an empty path, is labelled `(root)`. The test uses `z.string().safeParse(1)`.

## Relationships
- No graph neighbors are listed for this file. It imports `formatContractIssues` from `@/infrastructure/http/validate.ts` (the code under test), plus `vitest` and `zod` as external libraries.

## Notes
- The tests assert exact Zod message text, such as `Invalid input: expected string, received number`. A Zod upgrade that changes its wording would break these tests.
- Issues are read via `result.error?.issues ?? []`, after `expect(result.success).toBe(false)` in the first test.
=======
Unit tests for `formatContractIssues`, which produces the single-line-per-issue format used by every `[contract]` diagnostic (response, request and SSE-frame checks). The tests pin the format so these diagnostics stay grep-able and consistent wherever a payload drifts from its schema.

## Key elements
- **`formatContractIssues` test suite** (Vitest `describe`) with two cases:
  - **Dotted-path listing:** parses `{ id: 1, user: { age: 'x' } }` against a Zod object schema. It expects one line per issue, indented with two spaces and a dash, joined by `\n`:
    - `  - id: Invalid input: expected string, received number`
    - `  - user.age: Invalid input: expected number, received string`
  - **Root issues:** parses `1` against `z.string()`. An issue on the value itself is labelled `(root)`, giving `  - (root): Invalid input: expected string, received number`.

## Relationships
- This file has no graph neighbors. It is a standalone spec that imports only `formatContractIssues` (the unit under test), plus Vitest and `zod`.
- It uses real `zod` schemas and `safeParse` to generate the issues. Nothing is mocked.

## Notes
- The expected strings include Zod's own message text ("Invalid input: expected … received …"). A change in Zod's wording would break these tests even if `formatContractIssues` is unchanged.
- Issues are read via `result.error?.issues ?? []`, after asserting `success` is false in the first test.
>>>>>>> core
