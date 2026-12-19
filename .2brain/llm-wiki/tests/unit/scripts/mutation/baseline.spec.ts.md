---
source: tests/unit/scripts/mutation/baseline.spec.ts
source_sha256: 547fd6e08117f35a0a5f765e7453402600d83251f68b56534c30ada7c8cfd602
context_sha256: aa704ab1be7bdf6b7bf36fda5454a0343d5bd2145d5ed1be7510bc7af77fd0d2
generated_at: 2026-12-19T12:29:54.573890+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/mutation/baseline.spec.ts

## Purpose
Unit tests for `scripts/mutation/baseline.ts`, the per-file mutation-score ratchet used as a gate. The tests pin its central asymmetry: improvements raise the baseline, regressions never lower it. They run against synthetic Stryker-shaped reports, so no real mutation run is needed.

## Key elements
- **Fixture helpers**
  - `report(...[file, statuses][])` builds a Stryker-style report.
  - `scores(...)` builds per-file score records.
  - `baselineOf(...)` builds a `MutationBaseline` with a fixed `generatedAt`.
  - They take tuples instead of object literals because path-string keys trip the naming-convention lint rule.
  - Constants: `FILE`, `OTHER`, `NEWCOMER`, `GONE`.
- **`scoresFromReport`**
  - Score is killed as a percentage of viable mutants.
  - `Timeout` counts as killed.
  - `CompileError`, `RuntimeError` and `Ignored` are excluded from the denominator.
  - A file with no viable mutants scores 100.
  - An all-survived file scores 0 and is still listed.
  - Files are scored independently.
- **`compareToBaseline`**
  - Verdicts are `regressed`, `improved`, `held`, `new` and `removed`.
  - A drop of up to `SCORE_TOLERANCE` is not a regression.
  - With no baseline, every file is `new`.
  - A `new` verdict has the shape `{file, current, verdict}`.
- **`nextBaseline` (the ratchet)**
  - Records improvements.
  - Keeps the higher value on regression.
  - Records new files at their first score, including 0.
  - Drops files no longer mutated.
  - Is monotonic across repeated runs.
  - Stamps a parseable `generatedAt`.
- **`formatRegressions`**
  - Returns `''` when nothing regressed.
  - Otherwise names the file and both scores as `90.00` and `40.00`.
  - Output mentions the mutation HTML report location and `test:mutation:baseline`.
- **`formatUnrecorded`**
  - Returns `''` when every file has a baseline entry.
  - Otherwise names unrecorded files and their scores.
  - Mentions `test:mutation:baseline`.
- **`missingFromReport` (partial-run guard)**
  - Lists baseline files absent from the report.
  - Returns `[]` when the report covers the whole baseline, covers more than it, or there is no baseline.

## Relationships
- Imports `SCORE_TOLERANCE`, `compareToBaseline`, `missingFromReport`, `formatRegressions`, `formatUnrecorded`, `nextBaseline`, `scoresFromReport` and the `MutationBaseline` type from `scripts/mutation/baseline.ts`. It is the only subject under test.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is a neighbor in the same mutation test area. This file doesn't import it or reference it directly.

## Notes
- A missing baseline entry is deliberately not a pass. `formatUnrecorded` and the `new` verdict exist so that new files are surfaced.
- The tolerance is described as an error bar for the timeout/survivor race, not as slack.
- Partial runs (`stryker run --mutate <one file>`) are fine to run but must not be recorded. Recording one would drop the other baseline entries, and the next full run would then launder any regression in between.
- A file that leaves the mutate scope is reported as `removed` rather than ignored, so a reviewer can see it.
