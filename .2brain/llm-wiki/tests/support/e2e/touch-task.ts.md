---
source: tests/support/e2e/touch-task.ts
source_sha256: 134af7a5a2c41cfbe41457a761db48d8ac13ce868d5718d3312ce70a5037f018
context_sha256: c8713978ff0c697a026008f0556021d0d494b269551d8179ddec4961bc21d28f
generated_at: 2026-12-14T14:29:46.999140+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/touch-task.ts

## Purpose
The Node half of the touch-reachability check run from Cypress tests. It writes every touch finding to disk under `reports/touch/<spec>.json`. This keeps the non-failing hints from scrolling past once in a Cypress log, which is only read in `cypress open`. CI uploads the reports like the a11y reports. It must be a `cy.task` because the browser cannot write files.

## Key elements
- `TouchRecordRequest` — payload sent from the browser side:
  - `spec`: `Cypress.spec.relative`, which names the report file.
  - `context`: the label the caller passed to the check.
  - `url`: where the page was when scanned.
  - `findings`: an array of `TouchFinding`.
- `recordTouchFindings(request, directory)` — records one scan's findings and returns the absolute path of the report file. It delegates to `recordSpecEntry`, passing `url`, a `recordedAt` ISO timestamp and `findings` as the entry.

## Relationships
- `cypress.config.ts` registers this as a task and passes `reports/touch` as `directory`.
- `scripts/e2e/touch-findings.ts` supplies the `TouchFinding` type.
- `tests/support/e2e/spec-report.ts` supplies `recordSpecEntry`, which does the file writing. This file only builds the entry.
- `tests/support/e2e/touch.ts` is the browser-side counterpart that sends the `TouchRecordRequest`. This is inferred from the module docs and the request type's doc comment, since the file doesn't import it.

## Notes
- The `context` label is passed to `recordSpecEntry` as the second key after `spec`. How entries are grouped within a file is decided there, not here.
- `recordedAt` is set at record time with `new Date()`, not taken from the request.
