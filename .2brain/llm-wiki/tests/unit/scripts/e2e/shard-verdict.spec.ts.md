---
source: tests/unit/scripts/e2e/shard-verdict.spec.ts
source_sha256: 5cb41cab7377cc02d001f78a04180d15cb147bdd13015c6a0cc0d9746605259f
context_sha256: 732da06d6439dddc03e60694135267ade9b628f795ae08a8e9ffff7fdf2d9289
generated_at: 2026-12-14T15:01:08.258461+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/shard-verdict.spec.ts

## Purpose
Vitest unit tests for `scripts/e2e/shard-verdict.ts`. They pin down the rule that an e2e shard passes only when it exited 0, was not killed, and Cypress reported every assigned spec as finished.

## Key elements
- `healthy` — baseline `ShardOutcome` (`code: 0`, `signal: null`, `hung: false`, `quietMinutes: 10`, `assigned: 2`, `ran: 2`). Each test overrides one field.
- `describe('judgeShard')` — checks the verdict logic:
  - A clean exit with all specs run returns `{ ok: true }`.
  - A non-zero exit fails with `exit code 1`.
  - A signal fails with `ended by signal SIGKILL`, even if the wrapper exited 0.
  - A hung shard fails with a reason starting `HUNG: no output for 10 min`. This takes precedence over the signal the kill produced.
  - Fewer specs run than assigned fails with `only 1 of 2 specs ran`.
  - An exit 0 with no summary at all (`countFinishedSpecs('')`) fails.
- `describe('countFinishedSpecs')` — checks parsing of Cypress's "Run Finished" summary table:
  - Counts one row per spec regardless of result (pass, fail or skipped).
  - Counts rows with millisecond durations such as `962ms`.
  - Handles ANSI colour codes as printed by CI runners.
  - Counts a name wrapped over two lines once.
  - Counts two rows with the same truncated name twice.
  - Counts only the table after the last `(Run Finished)` marker.
  - Ignores the totals row and `Running:` lines, so output with no summary yields 0.

## Relationships
Imports `judgeShard`, `countFinishedSpecs` and the `ShardOutcome` type from `scripts/e2e/shard-verdict.ts`, the only module under test. The file has no other dependencies beyond `vitest`.

## Notes
- The `hung` case is tested with `code: null` and `signal: 'SIGKILL'`, to show that the HUNG reason wins over the signal reason.
- The summary fixtures use box-drawing characters and status glyphs (`✔`, `✖`, `−`) to mimic real Cypress output.
