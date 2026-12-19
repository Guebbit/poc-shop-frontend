---
source: scripts/e2e/shard-verdict.ts
source_sha256: 7bdb530cff0519a7e54cf712383f8a299c460f2b18cc40be3b5a32298795cdac
context_sha256: b23116faee76201b0d3f20d35da760c1b1f53ad8c6640e6fd82fcc762fd374b1
generated_at: 2026-12-19T10:52:16.097268+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/shard-verdict.ts

## Purpose
Pure logic that decides whether an E2E (Cypress) shard really passed. It combines exit code, terminating signal, watchdog hang status, and the number of specs Cypress reported finishing into one verdict. It exists because a shard killed from outside, or hung until a wrapper gave up, can exit 0 with most specs never run. Trusting the exit code alone made that a green gate.

## Key elements
- `ShardOutcome` (interface): what the runner knows about a finished shard process: `code` (null if ended by signal), `signal`, `hung` (killed by the watchdog for silence), `quietMinutes` (used in the message), `assigned` specs, and `ran` specs.
- `ShardVerdict` (type): `{ ok: true }` or `{ ok: false; reason: string }`.
- `countFinishedSpecs(output)`: counts the spec rows in the last Cypress final summary table.
  - It strips ANSI codes first with `stripVTControlCharacters`.
  - It only considers text after the last `(Run Finished)` marker.
  - Rows are matched by the `SUMMARY_ROW` regex: a status mark (`✔✖−-`), a name, then a duration such as `00:05` or `120ms`.
- `judgeShard(outcome)`: returns a verdict. Checks run in this order, and the first match wins:
  1. `hung` gives `HUNG: no output for N min, process group killed`.
  2. A non-null `signal` gives `ended by signal <signal>`.
  3. A non-zero `code` gives `exit code <code>`.
  4. `ran < assigned` gives `only X of Y specs ran (exit code 0 is not enough)`.
  5. Otherwise `{ ok: true }`.

## Relationships
- `scripts/e2e/run-shards.ts` is the runner this logic serves. It supplies the `ShardOutcome` values, including the watchdog's `hung` flag and the captured output. This file contains no process handling of its own.
- `tests/unit/scripts/e2e/shard-verdict.spec.ts` is the unit test for these pure functions.
- `tests/unit/scripts/e2e/shard-process.spec.ts` is a neighboring test in the same area. It is related through the dependency graph, but the file's content shows no direct interaction.

## Notes
- Check order matters: the most specific cause is reported first, so a hang masks any signal or exit code.
- Rows are not de-duplicated by name. Long names are truncated in the table, so two specs can print the same name, and each still counts.
- A wrapped name's second line has no status mark, so it is not counted as a row.
- Only the last summary table counts, so earlier tables cannot inflate the total.
