---
source: tests/support/e2e/layout-checks.ts
source_sha256: 7652c98da4cb7193515b9933d36f375b83f6be3cd33f996afed2a8f809398705
context_sha256: e2bee0a905727aedcbdd00100389b39da9dc3f282e8c5210a0ecb7cdc5ff5ba9
generated_at: 2026-12-14T14:27:54.660873+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/layout-checks.ts

## Purpose
Cypress layout checks that catch what a phone, tablet or short screen does to a page that looks fine on desktop. They run inside the a11y sweep at each size of the viewport matrix. Because Vuetify sets `html { overflow-x: hidden }`, too-wide content is clipped rather than scrolled, so the checks read each element's geometry and name the escaping element instead of waiting for a scrollbar. The page-reading code lives here, while pure rules (blocking, allowances, failure messages) are in `scripts/e2e/layout-findings.ts` so Vitest can reach them.

## Key elements
- `collectLayoutFindings` (named in the header doc; defined beyond the excerpt) — reads the live page synchronously and returns plain finding data.
- Custom Cypress commands, declared on `Cypress.Chainable`:
  - `cy.checkLayout(label, options)` runs the layout checks, records findings to `reports/a11y/<spec>.layout.json` and fails on blocking ones.
  - `cy.checkFocusWalk(label, options)` walks the first Tab stops and fails when a focused element is fully hidden by a fixed or sticky box (WCAG 2.4.11) or shows no focus indicator. It records to the same report.
  - `cy.checkTargetComfort(label)` runs axe's `target-size` rule at the 44 px comfort tier (WCAG 2.5.8 spacing allowance, not 2.5.5).
- `CheckLayoutOptions` takes `viewport`, optional `checks`, `mode`, `allow` and `narrow` (adds the input-font and scroll-x checks, true below 600 px).
- `CheckFocusWalkOptions` takes `viewport` and optional `allow`.
- `describeElement(element)` (exported) builds a stable path: a non-generated id, else the nearest `data-test` or landmark, then up to three `tag.class[:nth-of-type]` steps. It ignores Vuetify ids like `input-v-12`.
- Internal helpers:
  - `boxOf` and `textOf` (text cut to 40 chars) feed `toFinding`.
  - `inHiddenSubtree`, `isVisuallyHidden`, `countable` and `candidates` filter out elements no one can see (aria-hidden, inert, inactive overlays and drawers, tooltips, 1 px or clipped sr-only elements, script/style/head tags).
  - `inScrollContainer` detects ancestors that scroll sideways.
  - `findOverflow` finds elements past the viewport edge (skipping `position: fixed` and elements in scroll containers). It reports only the topmost escaping element of each group, names at most 10 and counts the rest. If nothing is named but `scrollWidth` exceeds the viewport, it adds a page-level finding.
- Constants: `LAYOUT_REPORT_TASK = 'recordLayoutFindings'`, `TOLERANCE = 1` px, `MAX_NAMED = 10`, `TEXT_LENGTH = 40`, `CONTROL_SELECTOR`, `WIDGET_ROOT`, `GENERATED_ID`, `NON_TEXT_INPUT`.

## Relationships
- `scripts/e2e/layout-findings.ts`: source of the pure logic and types imported here (`applyAllowances`, `blockingFindings`, `focusVisibility`, `gateMessage`, `TEXT_200_CSS`, `TEXT_SPACING_CSS`, `LayoutFinding`, `LayoutAllowance`, `LayoutCheckId`, `LayoutMode`, `FocusCheckId`).
- `scripts/e2e/viewports.ts`: supplies the `ViewportName` type for the size matrix.
- `tests/support/e2e/layout-task.ts`: supplies the `LayoutRecordRequest` type for the `recordLayoutFindings` task.
- `tests/support/e2e/commands.ts`: provides `waitForTransitions`.
- `tests/support/stub.ts`: provides `asStub`.
- `tests/support/e2e/a11y-sweep.ts`: runs these checks at each matrix size.
- `tests/e2e/specs/layout-checks.cy.ts`: the spec that exercises these commands.
- `tests/support/e2e/e2e.ts` and `scripts/tailwind-build.ts` are graph neighbors, but no interaction is visible in the shown part of the file.

## Notes
- Layout width is `clientWidth` (scrollbar excluded), never `innerWidth`.
- All edge comparisons allow 1 px of slack for sub-pixel rounding.
- `instanceof HTMLElement` is avoided in `describeElement` because it fails across the app window's realm. A cast is used instead.
- The header comment says the algorithms, thresholds and false-positive table are documented elsewhere in the repository's build docs.
