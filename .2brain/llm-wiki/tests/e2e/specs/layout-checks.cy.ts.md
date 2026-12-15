---
source: tests/e2e/specs/layout-checks.cy.ts
source_sha256: 762d2186971b7952ff1b73ff5b2f42f8325afa3cd48fceff4c30da819e80302d
context_sha256: dd88ecac8ec0304f9c0de2476eee841fa28cc9d18ba4e263eea3f99c95cb019c
generated_at: 2026-12-14T14:22:33.627721+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/layout-checks.cy.ts

## Purpose

A Cypress spec that tests the layout checks themselves. Each case plants a fixture into the live page shell and asserts that the check names the problem. Each negative case plants something that only looks wrong (a screen-reader-only span, an intentionally scrolling table) and asserts the check stays silent. The idea, stated in the file header, is that a check that has never failed has never been shown to work.

## Key elements

- `plant(html)`: appends a `div#plant` holding the given markup to `document.body`.
- `findingsOf(checks, extra)`: runs `collectLayoutFindings` on the current window with the given check IDs. `extra` takes `narrow` and `mode` (`'normal'` or `'text-spacing'`).
- `focusFindings()`: runs `collectFocusFindings`, which walks the first Tab stops.
- `about(findings, fragment)`: filters findings whose `selector` contains the fragment. Cases locate their fixtures with it, using `data-test` names like `plant-wide`.
- `beforeEach`: visits `/en`, waits for an `h1`, then calls `applyViewport('phone-small')`.
- Describe blocks:
  - **catch what is wrong**:
    - `overflow`: an element wider than the viewport, reported as blocking with a `> viewport` detail.
    - `raw-text`: `NaN` and message keys are flagged. `<code>`, `translate="no"` ids and domain names are not.
    - `clipped`: text cut off by a fixed width.
    - `covered`: a button under a fixed bar, with the covering element named. Also a control that is "unreachable" because it sits in a non-scrollable box, and the box's `scrollLeft` must still be 0 afterwards.
    - `input-font`: a field under 16px is flagged when `narrow` is true and ignored when it is false.
    - `overlay-fit`: an open drawer wider than the screen.
    - `clipped` in `text-spacing` mode: a line is cut only after spacing styles are injected.
  - **say nothing about what only looks wrong**:
    - A screen-reader-only span, an `aria-hidden` box, a skip link and a closed drawer produce no findings.
    - A control past the edge of a scrollable box produces none, and the box's `scrollTop` must still be 0.
    - Ellipsis text produces none.
    - A deliberately scrolling table yields only an `advisory` `scroll-x` finding.
  - **the focus walk**:
    - A focused field entirely under a sticky bar gives a blocking `focus-obscured` finding whose detail contains "entirely hidden by" and names the bar.
    - A field half covered gives an advisory `focus-obscured` finding.
    - A further case, about a focused control that draws no focus indicator, begins in the visible content. The rest is not shown.

## Relationships

- Imports the types `LayoutCheckId` and `LayoutFinding` from `scripts/e2e/layout-findings`. These define the check IDs and the finding shape (`check`, `severity`, `detail`, `selector`) that the assertions read.
- Imports `collectLayoutFindings` and `collectFocusFindings` from `tests/support/e2e/layout-checks`. These are the code under test.
- Imports `applyViewport` from `tests/support/e2e/apply-viewport`. The spec uses it to set the `phone-small` viewport before each case.
- Imports `switchToDarkTheme` from `tests/support/e2e/sweep-state`. The visible part of the file does not use it, so any use is in the truncated portion.

## Notes

- The file header is `// requires-module: none`.
- Fixtures are injected into the real `/en` page, so they inherit the app's styles.
- Several fixtures use `z-index:99999` and `position:fixed` to simulate overlays.
- `tabindex="1"` makes a planted field the first Tab stop, so the focus walk reaches it.
- Two cases assert that the collector leaves scroll positions at 0, which shows it puts boxes back after probing.
