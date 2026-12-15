---
source: scripts/e2e/report-flaky.ts
source_sha256: 902ba6f191cc494fb32c917f60ccf837e119a9e500c07599f9f8c2904254f602
context_sha256: c7966cebd456bedc10bf542150ab88ee0471532e7b003627e5ca06983cf88f5b
generated_at: 2026-12-14T09:37:23.951469+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/report-flaky.ts

## Purpose
A small `tsx` executable that prints the tests from the last Cypress run that passed only on a retry (flaky tests). It exists for runs that do not go through `run-shards.ts`, such as the live profile or a single spec. A CI step calls it after Cypress, regardless of Cypress's outcome.

## Key elements
- Shebang `#!/usr/bin/env tsx`: the file is run directly as a script.
- Top-level call to `printFlakyReport()`, imported from `./flaky-report`. This is the file's only behavior.

## Relationships
- `scripts/e2e/flaky-report.ts`: provides `printFlakyReport`. This file is a thin CLI entry point and the reporting logic lives there.

## Notes
- The header comment says it always exits 0, because a retry-pass is a warning and not a failure. The file itself contains no exit-code handling.
- It contains no logic of its own, so changes to what is reported or how belong in `flaky-report.ts`.
