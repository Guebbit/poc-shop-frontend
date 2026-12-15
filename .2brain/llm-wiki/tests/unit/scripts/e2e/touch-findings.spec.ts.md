---
source: tests/unit/scripts/e2e/touch-findings.spec.ts
source_sha256: d28cb203b9cd78b9a172011c7e4b968b1a0fe8ce82f6ea535eee93c310264032
context_sha256: 62980b40a8b1bc7ab1d2973075a4fdd53c707bdcccc7e17026620d3661da3f6f
generated_at: 2026-12-14T15:01:48.053992+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/touch-findings.spec.ts

## Purpose
Unit tests for `classifyTouchProbes` and `gatedFindings` from `scripts/e2e/touch-findings.ts`. Each classification rule gets a "red" probe (triggers a finding) and a "green" probe (passes cleanly). The tests cover touch-device problems: hover-only controls and information available only through `title` attributes or tooltips.

## Key elements
- `probe(overrides)`: factory that builds a `TouchProbe` for a plain, visible, interactive `button.save`. No rule fires on it by default, and each test overrides only the fields it needs.
- `describe('hidden-control')`: `hidden-control` fires on interactive controls with `opacity: 0` or `visibility: 'hidden'`.
  - A half-faded control (`opacity: 0.5`) and a fully visible control pass.
  - Hidden selection-control, file and field inputs are exempt, since the element beside or around them takes the tap.
  - Non-interactive hidden elements are ignored.
- `describe('title-only-data')`: `title-only-data` fires when a `title` holds information that the visible text lacks. This happens when CSS clipped the text (`clipped: true`) or JS truncated it with an ellipsis (`f3a9c1d2...`). It does not fire when the visible text already contains the title.
- `describe('title-only-hint')`: `title-only-hint` records a `title` that adds a hint on a non-control without truncation. An icon button whose `title` is its own accessible name passes.
- `describe('tooltip-on-non-control')`: `tooltip-on-non-control` fires when `describedByTooltip` is set on a non-control. The same tooltip on a button passes.
- `describe('grouping and the gate')`: identical findings are merged into one finding with `count` and at most three `selectors`. `gatedFindings` keeps the failing kinds (here `hidden-control`) and drops `title-only-hint`.

## Relationships
Imports `classifyTouchProbes`, `gatedFindings` and the `TouchProbe` type from `scripts/e2e/touch-findings.ts`, which is the only module under test. The tests use no browser or e2e runner. They feed hand-built probe objects straight into the classifier.

## Notes
- A finding has the shape `{ kind, detail, count, selectors }`. For `hidden-control`, `detail` is the selector.
- Groups of 5 identical hints produce `count: 5` but list only the first three selectors.
- `title-only-hint` is informational. Only `hidden-control` is shown as gated in these tests, and the other kinds' gating is not asserted.
