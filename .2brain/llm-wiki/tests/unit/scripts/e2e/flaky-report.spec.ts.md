---
source: tests/unit/scripts/e2e/flaky-report.spec.ts
source_sha256: 5e1d166395b8791ebeb78b4564b833e3e52a2156eba114a17eedac8017c96a9b
context_sha256: c7966cebd456bedc10bf542150ab88ee0471532e7b003627e5ca06983cf88f5b
generated_at: 2026-12-14T14:59:29.006881+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/flaky-report.spec.ts

## Purpose
Vitest unit tests for `scripts/e2e/flaky-report.ts`, which lists e2e tests that passed only on a retry. The tests pin down the key property: only retry-passes count as flaky. First-attempt passes and tests that failed every attempt must not be reported, since including them would bury the signal. File I/O is exercised against temp directories, never the real `reports/` directory.

## Key elements
- `reportFile()` — helper that creates a fresh temp directory (tracked in `scratch`) and returns a `nested/flaky.jsonl` path inside it. An `afterEach` hook removes the directories.
- `ENTRY` — a sample `FlakyTest` (`spec`, `title`, `attempts: 2`) used across cases.
- `flakyTestsIn` tests:
  - A test that passed after multiple attempts is kept, and its title array is joined with ` › `.
  - A first-attempt pass and an all-attempts failure are both dropped.
- Report file tests (`recordFlakyTests`, `readFlakyTests`, `resetFlakyReport`):
  - Entries accumulate across writes, as concurrent shards append them.
  - Recording an empty list leaves the report reading as empty.
  - `resetFlakyReport` returns the report to empty.
  - A line that isn't valid JSON is skipped rather than throwing.
- `formatFlakyReport` tests:
  - Returns `[]` when nothing was flaky.
  - In CI it emits a header line plus one `::warning file=…,title=Flaky e2e test::…` GitHub annotation per test.
  - Outside CI it emits plain `  - spec › title (attempt N)` lines.

## Relationships
Imports `flakyTestsIn`, `formatFlakyReport`, `readFlakyTests`, `recordFlakyTests`, `resetFlakyReport` and the `FlakyTest` type from `scripts/e2e/flaky-report.ts`, the only module under test.

## Notes
- The file is a JSONL store: one JSON entry per line, appended across writes.
- The second argument to `formatFlakyReport` is a boolean that selects CI (`true`) or plain (`false`) output.
- The report path is passed to the record, read and reset functions explicitly, which is how the tests avoid the default location.
