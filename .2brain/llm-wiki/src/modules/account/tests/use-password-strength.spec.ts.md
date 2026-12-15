---
source: src/modules/account/tests/use-password-strength.spec.ts
source_sha256: 211d7d88ab7c410464db3a750c8cdf356cc3cdba10df4c2d84f0604f98180e1c
context_sha256: 00fdf00554d9a18c5cb8dd5a106853a038f8192c26c343118d180af6b0aefe2f
generated_at: 2026-12-14T10:33:38.213567+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/use-password-strength.spec.ts

## Purpose
Vitest spec for the `usePasswordStrength` composable. It verifies that the composable derives a zxcvbn score from a reactive password ref, and that it clears the score for empty input. The zxcvbn libraries are fully mocked, so the tests exercise only the composable's own logic.

## Key elements
- `check`: a `vi.fn()` stub for zxcvbn's `check`. Each test sets a canned result such as `{ score: 3 }`.
- `vi.mock('@zxcvbn-ts/core')`: replaces `ZxcvbnFactory` with a `vi.fn` wrapping a named function that returns `{ check }`.
- `vi.mock('@zxcvbn-ts/language-common')` and `vi.mock('@zxcvbn-ts/language-en')`: return empty `dictionary`, `adjacencyGraphs` and `translations` objects.
- Test cases in `describe('usePasswordStrength')`:
  - Scores a non-empty password: `score` becomes 3 and `check` is called with `'correct-horse'`.
  - Clears the score for an empty password: the test asserts `toBeUndefined` on `score` and that `check` is not called.
  - Rescoring a changed password: `check` is called again, last with `'second-candidate'`, and `score` updates from 1 to 4.

## Relationships
- Imports `usePasswordStrength` from `src/modules/account/composables/use-password-strength.ts`, the only module under test. It passes a `ref` password in and reads the returned `score`.
- The composable's header comment says it loads zxcvbn through a dynamic import on first use. The spec's mocks stand in for those packages.

## Notes
- `ZxcvbnFactory` is mocked as a named function, not an arrow function, because the real export is called with `new`. An arrow function can't stand in for a constructor.
- The mock body is passed to `vi.fn` directly instead of through `mockImplementation`, because `mockReset` restores the original body and would drop an implementation set that way.
- Scoring is asynchronous, as the dynamic import suggests. The tests use `await vi.waitFor(...)` to wait for `score` to settle.
- The empty-password test calls `check.mockClear()` after the first score settles, so the `not.toHaveBeenCalled` assertion covers only the clearing step.
