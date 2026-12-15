---
source: scripts/e2e/flaky-report.ts
source_sha256: f2ffa1d0ae05adc9bca01f5490231d8f5f700f49e044de6fff16c16948940e09
context_sha256: 31764a321f1344e83e5489a89e3d9586a913f831f9ca1e7b0922e78f12177793
generated_at: 2026-12-14T09:35:50.164655+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/flaky-report.ts

## Purpose
Collects and reports e2e tests that passed only after a retry. Cypress is configured to allow one retry in `cypress run`, which would otherwise let flaky tests go green silently. This module records each retry-pass to a shared JSONL file and prints the list at the end of a run. It is deliberately fail-soft: it reports a warning and never fails the run.

## Key elements
- `FLAKY_REPORT_FILE` — default report path, `reports/e2e/flaky.jsonl` under the repo root (the `reports/` directory is gitignored).
- `FlakyTest` — the record type: `spec`, `title` (full title, levels joined with ` › `), and `attempts` (always ≥ 2).
- `TestResultLike` — the minimal slice of a Cypress test result that the module reads (`title[]`, `state`, `attempts[]`).
- `flakyTestsIn(spec, tests)` — keeps tests whose `state` is `'passed'` and that have more than one attempt, and maps them to `FlakyTest`.
- `recordFlakyTests(entries, file?)` — appends one JSON object per line. It creates the directory if needed, and does nothing for an empty list.
- `resetFlakyReport(file?)` — deletes the previous run's report (`rmSync` with `force`).
- `readFlakyTests(file?)` — parses the file line by line. It returns `[]` if the file is missing and silently skips blank or unparseable lines.
- `formatFlakyReport(entries, annotate)` — builds the output lines: a header plus one line per test. With `annotate` set, each line is a GitHub `::warning file=…,title=Flaky e2e test::…` annotation. Otherwise it is a plain `  - spec › title (attempt N)` line. It returns `[]` when there are no entries.
- `printFlakyReport(file?)` — reads the report and prints it with `console.warn`. It enables annotations when `GITHUB_ACTIONS === 'true'` and returns the entry count.

## Relationships
- `cypress.config.ts` — sets the one-retry policy this module compensates for. The header comment says Cypress' `after:spec` hook records the retry-passes, which implies the config calls `flakyTestsIn` and `recordFlakyTests`. That wiring is not visible in this file.
- `scripts/e2e/run-shards.ts` and `scripts/e2e/report-flaky.ts` — the runners that, per the header comment, print the report at the end of a run. This file does not show which functions they call.
- `tests/unit/scripts/e2e/flaky-report.spec.ts` — unit tests for this module. The optional `file` parameters exist so tests can point elsewhere.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` — only a graph neighbor. This file has no visible interaction with it.

## Notes
- Several parallel shards append to the same file. Each write is a single short `appendFileSync` of whole lines, so writes should not interleave mid-line.
- `resetFlakyReport` must be called to clear a stale report, so that a run reports only its own retries. Nothing in this file calls it automatically.
- `readFlakyTests` casts parsed lines to `FlakyTest` without validating them. This relies on the module being the file's only writer.
- A retry-pass never changes the exit status. Its only visibility is the printed warning or annotation.
