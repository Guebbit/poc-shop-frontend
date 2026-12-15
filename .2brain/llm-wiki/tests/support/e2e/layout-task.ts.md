---
source: tests/support/e2e/layout-task.ts
source_sha256: db29de35c56845685f0889e64431ee452e9ba928b19333faccf4dfa6860a5a27
context_sha256: 9d150b42a9f4c860eb665a6126b219318a66147ee32906e538ae1d6c58750fca
generated_at: 2026-12-14T14:28:03.905380+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/layout-task.ts

## Purpose
The Node half of `cy.checkLayout()`. The browser half fails only on blocking layout findings, and the Cypress log is rarely read in `cypress run`. This module writes every finding, including advisory and accepted ones, to `reports/a11y/<spec>.layout.json`, next to the axe report that CI already uploads. It has to be a `cy.task` because the browser cannot write files. It is registered in `cypress.config.ts`.

## Key elements
- `LayoutRecordRequest` is the payload `cy.checkLayout()` sends to the task:
  - `spec` is `Cypress.spec.relative`, and the report file is named after it.
  - `context` is the state's label, size and text mode, and it is the report entry's key.
  - `url` is the page URL when the checks ran.
  - `findings` is a `LayoutFinding[]`.
- `recordLayoutFindings(request, directory)` records one audited state's findings. It calls `recordSpecEntry` with the `.layout` suffix and an entry of `{ url, recordedAt (ISO timestamp), findings }`. It returns the absolute path of the report file. The config passes `reports/a11y` as `directory`.

## Relationships
- `cypress.config.ts` registers `recordLayoutFindings` as a task and supplies the `reports/a11y` directory.
- `scripts/e2e/layout-findings.ts` provides the `LayoutFinding` type, which is imported as a type only.
- `tests/support/e2e/spec-report.ts` provides `recordSpecEntry`, which does the actual per-spec report writing and keying. This file only builds the entry and chooses the `.layout` suffix.
- `tests/support/e2e/layout-checks.ts` is a graph neighbor, but this file does not import it or reference it, so no interaction is visible here.

## Notes
- Every finding is recorded, not just the blocking ones. The browser half does the failing.
- `recordedAt` is generated at record time with `new Date().toISOString()`.
