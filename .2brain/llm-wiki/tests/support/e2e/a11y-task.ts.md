---
source: tests/support/e2e/a11y-task.ts
source_sha256: fcae3fa5cdc228aa7aa4cf9ae65e8a31d857334a77496c6a8a62394dfd8538b8
context_sha256: 11d6788532aac6b455ed8d858ad0f642d7d88c852c1f8fd99030b37760819483
generated_at: 2026-12-14T14:24:37.351279+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/a11y-task.ts

## Purpose
The Node half of `cy.checkPageA11y()`. The browser half only gates on `serious`/`critical` axe findings and logs the rest, and those logs are effectively lost in `cypress run`. This task writes every finding to disk as one JSON file per spec under `reports/a11y/`, which CI uploads as an artifact. If the gating threshold is tightened later, there is already data to work from. It has to be a `cy.task` because the browser cannot write files.

## Key elements
- `A11yViolationRecord` — the trimmed subset of an axe `Result` that is kept: `id`, `impact`, `help`, `helpUrl`, `tags`, and `nodes` (each with `target` and `html`).
- `A11yRecordRequest` — the payload sent from the browser:
  - `spec` is `Cypress.spec.relative`, and the report file is named after it.
  - `context` is the label passed to `cy.checkPageA11y()`.
  - `url` is the page address when axe ran.
  - `violations` are the findings.
  - `needsReview` holds axe's `incomplete` results. They are reported for a human and never gate.
- `recordA11yViolations(request, directory)` — records one audit's findings and returns the absolute path of the report file. It delegates to `recordSpecEntry`, adding `url`, a `recordedAt` ISO timestamp, `violations`, and `needsReview`.

## Relationships
- `tests/support/e2e/spec-report.ts` — provides `recordSpecEntry`, which does the read-merge-write of the per-spec file, with one entry per audited state. This file only shapes the entry.
- `cypress.config.ts` — registers this function as a task and passes `reports/a11y` as the `directory` argument.

## Notes
- The task must return something serialisable. `undefined` makes Cypress fail the command, which is why the file path is returned.
- Only a subset of each axe result is stored (element target and HTML, not the whole DOM).
