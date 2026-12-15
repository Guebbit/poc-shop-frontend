---
source: scripts/e2e/contract-mismatch.ts
source_sha256: 5168df73da642499b75c903e64d99a3eb17296a88dafaa30ba23b4ea6b94a0cf
context_sha256: 04d249503e8b841c3e9fa81e05ddf945b21e2eccdff4cdbc33090aa470bb5b7a
generated_at: 2026-12-14T09:35:03.918385+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/contract-mismatch.ts

## Purpose
Holds the pure predicate that decides whether a single `console.error` call is the app's contract-mismatch diagnostic. The global Cypress hook turns that line into a failed test. It has no Cypress or window dependency, so a unit test can pin its cases directly.

## Key elements
- `isContractMismatch(parameters: unknown[]): boolean`: reads only the first argument. It reports a mismatch only if that argument is a string that contains both `[contract]` and `CONTRACT_MISMATCH_TEXT`.

## Relationships
- Imports `CONTRACT_MISMATCH_TEXT` from `src/infrastructure/http/contract-mismatch-text.ts`. That constant is the shared text that identifies a genuine mismatch.
- `tests/support/e2e/commands.ts` is the global Cypress hook that, per the file's doc comment, uses this decision to fail tests.
- `tests/unit/scripts/e2e/contract-mismatch.spec.ts` is the unit test that exercises this function.

## Notes
- Both conditions are required. The `[contract]` check excludes unrelated errors. The `CONTRACT_MISMATCH_TEXT` check keeps other `[contract]` notes from failing a test.
- Non-string first arguments, such as `Error` objects, never match. Arguments after the first are ignored.
