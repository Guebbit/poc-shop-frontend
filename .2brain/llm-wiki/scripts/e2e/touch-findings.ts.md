---
source: scripts/e2e/touch-findings.ts
source_sha256: 0ee7cbf827aa821de307bfac2e0ebd03023a603a04a02d07c7e7f8ef9d94ae95
context_sha256: 5a25bca0ee038a6f647a6c16618f91bb9260fe374d3a53d06ecc214e7297ea50
generated_at: 2026-12-14T09:39:05.246689+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/touch-findings.ts

## Purpose
A pure, DOM-free classifier for touch reachability: given plain `TouchProbe` records describing a page, it reports what a finger cannot reach (hover-only or hidden things). The collector in `tests/support/e2e/touch.ts` reads the live page into probes. This file holds only the rules, so they can be unit tested without a DOM.

## Key elements
- `TouchProbe` — interface for the data read off one element. It includes the selector, control and interactive flags, effective opacity, visibility, the allowlist flags (`selectionControlInput`, `fileInput`, `fieldInput`), the `title` and visible `text`, whether the text is `clipped`, the `accessibleName`, and `describedByTooltip`.
- `TouchFindingKind` — union of `'hidden-control' | 'title-only-data' | 'title-only-hint' | 'tooltip-on-non-control'`.
- `TouchFinding` — a grouped hit with `kind`, `detail`, `count`, and up to 3 example `selectors`.
- `GATED_KINDS` — the kinds that fail a test: `hidden-control`, `title-only-data` and `tooltip-on-non-control`. `title-only-hint` is recorded but not gated, so someone triages it.
- `classifyTouchProbes(probes)` — applies the rules to every probe. It groups hits by (kind, detail) and returns one finding per group in first-seen order.
- `gatedFindings(findings)` — filters findings down to the gated kinds.
- Internal helpers:
  - `hitsOf` collects the rule hits for one probe.
  - `titleKind` decides the title-related kind.
  - `holdsDataOnlyInTitle` detects clipped text, or text that is the title cut short with a trailing `...` or `…`.
  - `isAllowlisted` is true for selection-control, file and field inputs.
  - `addHit` folds a hit into its group.

## Rules
- **hidden-control**: the probe is `interactive`, has opacity below `0.1` or `visibility === 'hidden'`, and is not allowlisted. `detail` is the selector.
- **title-only-data / title-only-hint**: applies when there is a `title` that the visible text does not contain.
  - It is `title-only-data` if the text is clipped or ellipsis-truncated.
  - Otherwise it is `title-only-hint`, unless the element is a control whose accessible name already includes the title.
  - `detail` is the title text.
- **tooltip-on-non-control**: `describedByTooltip` is set on an element that is not a control. `detail` is the selector.

## Relationships
- `tests/support/e2e/touch.ts` supplies the `TouchProbe` records by collecting them from the live page.
- `tests/support/e2e/touch-task.ts` and `tests/e2e/specs/touch.cy.ts` are the e2e side of the pipeline. They are presumably where the classifier output and `gatedFindings` are consumed.
- `tests/unit/scripts/e2e/touch-findings.spec.ts` unit-tests the rules with plain probe records.

## Notes
- The module's doc comment points to `docs/understand/design-system.md` for why a finger cannot hover.
- Grouping avoids repeating one hint many times, for example a dictionary of identical cells.
