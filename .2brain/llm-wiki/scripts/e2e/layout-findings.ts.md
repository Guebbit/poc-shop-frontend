---
source: scripts/e2e/layout-findings.ts
source_sha256: a5d1fcd48c0e21a46d5a27c430e00de95be9a3a87b0e6a8cab7a2b9aaaa19f66
context_sha256: 3faec27b8ae9703f858988740d5e90710e550eb248bfc7aa377284b30b7545aa
generated_at: 2026-12-19T10:50:53.497447+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/layout-findings.ts

## Purpose
Holds the browser-free rules of the layout sweep: the shape of a finding, which findings block a run, how a test case can accept a finding, and how a failure message reads. The DOM-facing collector lives elsewhere (`collectLayoutFindings` in `tests/support/e2e/layout-checks.ts`). Keeping the judging logic here lets it be unit tested without a DOM.

## Key elements
- **Types**
  - `LayoutCheckId` names the layout checks: `overflow`, `overlay-fit`, `clipped`, `covered`, `input-font`, `scroll-x`, `raw-text`.
  - `FocusCheckId` names the focus-walk checks: `focus-obscured`, `focus-indicator`.
  - `LayoutMode` is `normal`, `text-spacing` or `text-200`.
  - `LayoutFinding` is plain data (check, mode, severity `blocking` or `advisory`, selector, text, detail, rect, optional `allowed` reason).
  - `LayoutAllowance` accepts one element (by selector) for one check, with a reason and optional viewport limits.
  - `LayoutCaseOptions` has `only` (restrict viewports, with a reason) and `allow` (a list of allowances).
- `assertReason` / `assertCaseOptions`: throw if a reason is under 20 characters or starts with todo/fixme/temp. Both are meant to fail when the spec is collected.
- `applyAllowances`: tags matching findings with `allowed: reason` and returns them in the list, so they still reach the report. A match needs the same check, a selector match and a viewport match.
- `blockingFindings`: keeps findings that are `blocking` and not allowed.
- `gateMessage`: builds `[layout <label> @ <viewport>] N blocking finding(s):` followed by one line per finding, in the same style as the axe gate.
- `sizesFor`: filters the matrix order by a case's `only.viewports`. It keeps matrix order and returns all sizes when `only` is absent.
- `focusVisibility` / `FocusVisibility`: classifies sampled points as `hidden` (none seen), `partly-hidden` or `visible`. This follows WCAG 2.4.11 (fails only when fully hidden) and 2.4.12 (any part hidden), so partly hidden is advisory.
- `TEXT_SPACING_CSS`, `TEXT_200_CSS`: CSS injected to emulate WCAG 1.4.12 text spacing and a 200% font size.
- `TEXT_MODE_AT`: maps viewports to extra text modes (`desktop` → `text-200`, `phone` → `text-spacing`).

## Relationships
- Imports the `ViewportName` type from `scripts/e2e/viewports.ts`.
- `tests/support/e2e/layout-checks.ts` produces the findings, which this file then judges. It is also the collector named in the module doc.
- `tests/support/e2e/layout-task.ts`, `tests/support/e2e/a11y-sweep.ts` and `tests/e2e/specs/layout-checks.cy.ts` sit next to this file in the dependency graph. This file's exports suit them (case options, allowances, gate messages, text modes). The file itself doesn't show how they use it.
- `tests/unit/scripts/e2e/layout-findings.spec.ts` unit tests these rules.

## Notes
- Allowances are per element and per check, never for a whole check (D2.8). Allowed findings are marked, not removed.
- Selector matching is an exact match, or the pattern followed by `.`, a space or `[`. The `LayoutAllowance.selector` doc mentions only a space or `.`, but the code also accepts `[`.
- Text modes are applied only at the sizes listed in `TEXT_MODE_AT`. Other sizes are checked in `normal` mode only.
