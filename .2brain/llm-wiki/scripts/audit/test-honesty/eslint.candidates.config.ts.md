---
source: scripts/audit/test-honesty/eslint.candidates.config.ts
source_sha256: 82ee66e6215262de31ccdf511c6f2fda91c29e65c3c762f70a4dcc4bd0bcacec
context_sha256: eadac567d1ea06e1484d40ed9f49d99bbf6497878dcda9ceebee80e81eec1f27
generated_at: 2026-12-14T09:28:49.375902+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/test-honesty/eslint.candidates.config.ts

## Purpose
A report-only ESLint config for the `test-honesty` audit. It lists every `it`/`test` whose assertions are all weak, meaning they pass for almost any value. It is not part of the lint gate. The gate's own rules refuse a conditional, a missing and a duplicate-titled `expect`. This config is only run by `npm run audit:test-candidates`.

## Key elements
- `WEAK_MATCHERS` (internal): a regex alternation of weak matcher suffixes: `BeDefined`, `BeTruthy`, `BeInstanceOf`, `BeNull`, `BeUndefined`, `Throw`, `MatchSnapshot` and `MatchInlineSnapshot`. The snapshot matchers count as weak because they pin a whole render and check no single behaviour.
- `WEAK_CALL` (internal): an esquery selector for a `toXxx` matcher call from the weak list.
- `EXISTS_CALL` (internal): a selector for a matcher call that contains an `.exists()` call. In Vue Test Utils, `expect(wrapper.exists()).toBe(true)` looks strong but only checks that something mounted.
- `STRONG_CALL` (internal): a selector for a `toXxx` call that is neither in the weak list nor over `.exists()`. This is a real assertion.
- `WEAK_ONLY_SELECTOR` (exported): matches `it(...)`/`test(...)` calls that contain at least one weak or `exists()` assertion and no strong one.
- `candidatesConfig` (default export): a flat-config `Linter.Config[]`. It applies to `**/*.ts` with the `typescript-eslint` parser. It enables `no-restricted-syntax` at `warn` with `WEAK_ONLY_SELECTOR` and the message "every assertion in this test is weak".

## Relationships
- `tests/unit/scripts/audit/test-candidates.spec.ts` is the neighbor listed in the dependency graph. It is the associated unit test for this audit config.

## Notes
- The selector produces known false positives, which the file accepts for a candidate list. An asserting helper and Cypress `cy.*` assertions do not count as strong.
- The rule is only a `warn`, and it works by reporting syntax matches rather than by analysing test behaviour.
