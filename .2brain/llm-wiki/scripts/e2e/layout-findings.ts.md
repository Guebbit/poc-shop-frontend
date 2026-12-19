---
source: scripts/e2e/layout-findings.ts
source_sha256: a5d1fcd48c0e21a46d5a27c430e00de95be9a3a87b0e6a8cab7a2b9aaaa19f66
context_sha256: 3faec27b8ae9703f858988740d5e90710e550eb248bfc7aa377284b30b7545aa
<<<<<<< HEAD
generated_at: 2026-12-14T09:36:08.131447+00:00
=======
generated_at: 2026-12-19T06:02:08.220444+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/layout-findings.ts

## Purpose
<<<<<<< HEAD
Holds the browser-free rules of the layout sweep: what a layout finding is, which findings block a run, how a test case accepts a finding, and how a failure message reads. The module doc says it is split from the DOM-side collector so these rules can be unit tested without a DOM.

## Key elements
- **Types**
  - `LayoutCheckId` and `FocusCheckId` name the checks. The layout checks are `overflow`, `overlay-fit`, `clipped`, `covered`, `input-font`, `scroll-x` and `raw-text`. The focus checks are `focus-obscured` and `focus-indicator`.
  - `LayoutMode` is `normal`, `text-spacing` or `text-200`.
  - `LayoutFinding` is plain data (check, mode, severity `blocking`/`advisory`, selector, text, detail, rect, optional `allowed` reason).
  - `LayoutAllowance` accepts one selector for one check, with a reason and an optional `viewports` limit.
  - `LayoutCaseOptions` has `only` (restrict viewports, with a reason) and `allow` (a list of allowances).
- `assertReason(reason, where)` throws unless the reason is at least 20 characters (after trimming) and does not start with `todo`, `fixme` or `temp` (case-insensitive). The error message points to an opt-out section in the layout-sweep docs.
- `assertCaseOptions(name, options)` runs `assertReason` on the `only` reason and on each `allow` reason.
- `applyAllowances(findings, viewport, allow)` returns the findings with `allowed` set to the reason on those that match an allowance. A match needs the same check, a selector match and a viewport match. The first matching allowance wins.
- `blockingFindings(findings)` returns findings that are `blocking` and have no `allowed`.
- `gateMessage(label, viewport, blocking)` formats the failure text `[layout <label> @ <viewport>] N blocking finding(s):`, followed by one line per finding. Each line is `check (mode) — selector — detail`, and the mode is omitted when it is `normal`.
- `sizesFor(order, options)` returns the matrix sizes a case runs at: all of them, or those in `only.viewports`, kept in matrix order.
- `FocusVisibility` and `focusVisibility(seen, sampled)` return `hidden` when no sampled point shows the element, `partly-hidden` when some do not, and `visible` otherwise.
- `TEXT_SPACING_CSS` is the WCAG 1.4.12 text-spacing override.
- `TEXT_200_CSS` approximates a 200% font setting with `html { font-size: 200% }`.
- `TEXT_MODE_AT` maps `desktop` to `text-200` and `phone` to `text-spacing`. It is the policy for which size gets which extra text mode.

## Relationships
- Imports the `ViewportName` type from `scripts/e2e/viewports.ts`.
- `tests/support/e2e/layout-checks.ts` hosts `collectLayoutFindings`, which turns a live page into the findings this file judges.
- `tests/unit/scripts/e2e/layout-findings.spec.ts` unit tests these rules.
- `tests/e2e/specs/layout-checks.cy.ts`, `tests/support/e2e/layout-task.ts` and `tests/support/e2e/a11y-sweep.ts` are graph neighbors. The file itself shows no direct interaction beyond the finding and option types, and says `gateMessage` is shaped like the axe gate's.

## Notes
- Selector matching is exact, or the pattern followed by `.`, a space or `[`. The `selectorMatches` helper and the `LayoutAllowance.selector` doc comment differ here: the doc comment lists only space and `.`, while the code also accepts `[`.
- An allowed finding stays in the list so it still reaches the report. It only stops counting as blocking.
- Allowances are per element and per check, never a whole check (D2.8).
- `focusVisibility` follows WCAG 2.4.11 and 2.4.12. A part-hidden element is advisory, and only a fully hidden one is treated as a failure.
- Bad reasons throw when `assertCaseOptions` runs, which the source comments say is when the spec is collected.
=======
Holds the layout sweep's rules that need no browser. These rules cover what a finding is, which findings block a run, how a case accepts one, and how a failure message reads. The DOM-facing collector (`collectLayoutFindings` in `tests/support/e2e/layout-checks.ts`) produces findings, and this file judges them. The split keeps the rules unit-testable without a DOM.

## Key elements
- **Types**
  - `LayoutCheckId`: `overflow`, `overlay-fit`, `clipped`, `covered`, `input-font`, `scroll-x`, `raw-text`.
  - `FocusCheckId`: `focus-obscured`, `focus-indicator`. These are the focus-walk checks, run apart from the layout checks.
  - `LayoutMode`: `normal`, `text-spacing` or `text-200`.
  - `LayoutFinding`: plain data with `check`, `mode`, `severity` (`blocking` or `advisory`), `selector`, `text`, `detail`, `rect` and an optional `allowed` reason.
  - `LayoutAllowance`: accepts one selector for one check, with a reason and optional `viewports`.
  - `LayoutCaseOptions`: `only` (restrict the sizes) and `allow` (a list of allowances).
- `assertReason` / `assertCaseOptions`: throw if a reason is shorter than 20 characters or starts with `todo`, `fixme` or `temp`. The error message points to an "opting out" section in the layout-sweep docs. `assertCaseOptions` checks every `only` and `allow` reason in a case.
- `applyAllowances`: tags matching findings with `allowed: reason` and returns every finding, so accepted ones still reach the report. A match needs the same check, a selector match and a viewport in the allowance's list (or no list).
- `blockingFindings`: keeps findings that are `blocking` and not allowed.
- `gateMessage`: builds `[layout <label> @ <viewport>] N blocking finding(s):`, followed by one line per finding. The mode is shown only when it is not `normal`.
- `sizesFor`: filters the matrix order by a case's `only.viewports`. With no `only`, it returns all sizes.
- `focusVisibility`: turns sampled-point counts into `visible`, `partly-hidden` or `hidden`.
- `TEXT_SPACING_CSS` / `TEXT_200_CSS`: the CSS injected for the WCAG 1.4.12 text-spacing mode and an approximate 200% font size.
- `TEXT_MODE_AT`: the policy for which size gets which extra text mode. `desktop` gets `text-200` and `phone` gets `text-spacing`.

## Relationships
- Imports the `ViewportName` type from `scripts/e2e/viewports.ts`. That type is used for matrix sizes and allowance scoping.
- The collector and runner under `tests/support/e2e/` (`layout-checks.ts`, `layout-task.ts`) and the Cypress spec `tests/e2e/specs/layout-checks.cy.ts` are neighbors in the graph. The file's own comments name `layout-checks.ts` as the producer of findings. The other neighbors' usage is not visible here.
- `tests/support/e2e/a11y-sweep.ts` is a graph neighbor. The only visible link is that `gateMessage` is "shaped like the axe gate's".
- `tests/unit/scripts/e2e/layout-findings.spec.ts` unit-tests these pure functions.

## Notes
- Allowances are per element and per check, never a whole check (D2.8).
- Selector matching is an exact match or a prefix followed by `.`, a space or `[`. The `LayoutAllowance.selector` doc mentions only a space or `.`, but `selectorMatches` also accepts `[`.
- `focusVisibility` supports a severity split. Fully hidden fails WCAG 2.4.11 (AA). Partly hidden is reported as advisory under 2.4.12 (AAA).
- Reasons are validated when the spec is collected, so a bad exemption fails early.
>>>>>>> core
