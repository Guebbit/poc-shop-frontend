---
source: tests/unit/scripts/audit/test-candidates.spec.ts
source_sha256: 7aa044d882834a7ff2e1f87a7d41b7881ceee27adf1ffabf1cde39150c6a8b1e
context_sha256: 5cfa1b7de4446186375099714ca9e1b3af14e9ed48449322b53b54f352950a6f
generated_at: 2026-12-19T12:26:24.695708+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/test-candidates.spec.ts

## Purpose
Unit tests for the ESLint config at `scripts/audit/test-honesty/eslint.candidates.config.ts`. That config flags tests whose assertions are all "weak". It is the one cut the lint gate does not make. This spec lints small inline test snippets with the config and checks which ones get flagged.

## Key elements
- `linter`: an ESLint `Linter` built with `configType: 'flat'`, so it can lint code programmatically with a flat config.
- `weakOnlyTests(code)`: lints a snippet as a sample spec file with the audit config. It returns the number of messages with severity `1` (warnings), which is the count of weak-only tests.
- `describe('test-honesty candidates config')` has three `it.each` tables:
  - **Real assertion present (expects 0):**
    - A weak `toBeDefined()` next to a concrete `toBe(1)`.
    - `rejects.toThrow` and `rejects.toEqual`.
    - `exists()` next to a `text()` check.
    - A `.find(...).text()` `toContain`.
  - **Only weak assertions (expects 1):**
    - A lone `toBeDefined()`.
    - `not.toThrow()` inside a `test(...)` call.
    - `resolves.toBeTruthy()`.
    - `html()` with `toMatchSnapshot()`.
  - **Only `exists()` assertions (expects 1):**
    - `wrapper.exists()` with `toBe(true)`.
    - Several `exists()` calls with `toBe(true)` or `toBeTruthy()`.

## Relationships
- It imports the default export of `scripts/audit/test-honesty/eslint.candidates.config.ts`, which is the only module under test. It passes that export to ESLint's `Linter` as the flat config.

## Notes
- The snippets are never run. They are only parsed and linted, so identifiers like `a`, `p` and `w` need no definitions.
- Both `it(...)` and `test(...)` are covered, but only in the weak-only case.
- A test with at least one non-weak assertion is not flagged, even if it also contains weak ones.
- The tests depend on the config reporting candidates as warnings (severity 1).
