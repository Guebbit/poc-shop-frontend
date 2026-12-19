---
source: tests/unit/infrastructure/http/contract-issues.spec.ts
generated_at: 2026-12-19T12:18:59.371232+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/contract-issues.spec.ts

## Purpose
Vitest unit tests for `formatContractIssues`, which produces the single-line-per-issue format used by every `[contract]` diagnostic (response, request and SSE-frame checks). A consistent, grep-able format means payload drift looks the same wherever it is reported.

## Key elements
- `describe('formatContractIssues')` has two tests. Both build real Zod `safeParse` failures and pass `result.error?.issues ?? []` to the formatter.
- **Multiple issues test:** a nested object schema with two invalid fields is parsed. The test expects each issue on its own line, indented with two spaces and prefixed with `- `. The path is dotted (`user.age`). The expected output is:
  - `  - id: Invalid input: expected string, received number`
  - `  - user.age: Invalid input: expected number, received string`
- **Root issue test:** `z.string().safeParse(1)` fails on the value itself. The test expects the path to be shown as `(root)`, giving `  - (root): Invalid input: expected string, received number`.

## Relationships
This file has no graph neighbors. It imports `formatContractIssues` from `@/infrastructure/http/validate.ts`, which is the code under test, and it uses `vitest` and `zod`.

## Notes
- The expected messages (`Invalid input: expected …, received …`) are Zod's own issue messages, so the assertions depend on the installed Zod version's wording.
- Lines are joined with `\n`, with no trailing newline and no header line.
