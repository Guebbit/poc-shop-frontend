---
source: tests/unit/infrastructure/http/contract-issues.spec.ts
generated_at: 2026-12-14T14:44:29.812266+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/contract-issues.spec.ts

## Purpose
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
