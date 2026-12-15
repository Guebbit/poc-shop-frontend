---
source: scripts/e2e/shard-verdict.ts
source_sha256: 7bdb530cff0519a7e54cf712383f8a299c460f2b18cc40be3b5a32298795cdac
context_sha256: 7bba749b2da5532248996ce433f3c84792c361e1d0e8be3f33b859d4d7e13b66
generated_at: 2026-12-14T09:38:13.843163+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/shard-verdict.ts

## Purpose
The pure decision logic for "did this E2E shard really pass". It folds exit code, signal, hang status and the number of specs Cypress reported finishing into one verdict. It exists because a shard killed externally, or hung until a wrapper gave up, can exit 0 with most specs never run, and trusting the exit code alone produced a green gate.

## Key elements
- `ShardOutcome` (interface): what the runner knows about a finished shard: `code`, `signal`, `hung`, `quietMinutes`, `assigned`, `ran`.
- `ShardVerdict` (type): `{ ok: true }` or `{ ok: false; reason: string }`.
- `countFinishedSpecs(output)`: strips ANSI codes with `stripVTControlCharacters`, takes the text after the last `(Run Finished)` marker, and counts the spec rows (status mark, name, duration) of Cypress' final summary table.
- `judgeShard(outcome)`: returns the first matching failure, checked in this order:
  1. `hung`: `HUNG: no output for N min, process group killed`
  2. a non-null `signal`: `ended by signal ...`
  3. a non-zero `code`: `exit code ...`
  4. `ran < assigned`: `only X of Y specs ran (exit code 0 is not enough)`

  Otherwise it returns `{ ok: true }`.

## Relationships
- Its neighbors `scripts/e2e/run-shards.ts` and `scripts/e2e/shard-process.ts` are the likely consumers: the runner supplies the observed outcome (including the watchdog's `hung` flag and captured output). This file does not import them or any other project file; its only import is `node:util`.
- `tests/unit/scripts/e2e/shard-verdict.spec.ts` is the unit test for this file.
- `tests/unit/scripts/e2e/shard-process.spec.ts` is related through the graph, but this file shows no direct interaction with it.

## Notes
- Check order matters: the most specific cause is reported first.
- Colour codes are stripped before matching because on CI Cypress colours the status marks, and the row regex would otherwise match none of them.
- Only the last `(Run Finished)` section is counted, so earlier tables are not added in.
- Rows are not de-duplicated by name, because long names are truncated and two specs can print the same one. A wrapped name's second line has no status mark, so it is not counted as a row.
- `ran < assigned` is the only check on spec count. `ran > assigned` still passes.
