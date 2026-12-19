---
source: tests/unit/scripts/e2e/layout-findings.spec.ts
source_sha256: a02f32eedc6f0f546edbea6325aeb6d44cd0f0f4927cbad3feb45cfe8f422277
context_sha256: d9cc7488a9905eda233efa9968276906b2981dd2f2e88e14afd3b12b42f01599
generated_at: 2026-12-19T12:28:01.961230+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/layout-findings.spec.ts

## Purpose
Vitest unit tests for `scripts/e2e/layout-findings.ts`, which holds the rules around a layout finding. These cover what blocks, how a case accepts a finding, which reasons are refused, how a failure message reads, and which viewport sizes a case runs at. They are pure-function tests and need no browser.

## Key elements
- `finding(overrides)` is a test factory. It builds a blocking `overflow` `LayoutFinding` on `main div.card`, with a rect 352px wide.
- `assertReason` tests:
  - A real argument passes.
  - Empty, too-short, and placeholder reasons (`''`, `'x'`, `'too short'`, `'TODO: ...'`) throw `/not a reason/`.
  - The error message must match `/layout-sweep\.md#opting-out/`, so it points at a docs anchor.
- `assertCaseOptions` tests:
  - It validates the reason of an `only` and of every `allow`.
  - The thrown error names the case.
  - `undefined` options pass.
- `applyAllowances` tests:
  - A finding is marked `allowed` with the reason when the check and selector match.
  - A descendant selector (`main div.card button.pay`) is also accepted.
  - A sibling that only shares a prefix (`div.card-wide`) is not accepted.
  - A different check on the same element is not accepted, so an allowance never covers a whole check.
  - `viewports` limits an allowance to the sizes it names.
  - Accepted findings stay in the list for the report.
- `blockingFindings` tests: it keeps only blocking findings with no `allowed` mark, and drops advisory and accepted ones.
- `gateMessage` tests: the message has the header `[layout <case> @ <size>] N blocking finding(s):`. It then has one line per finding, in the form `check — selector — detail`. A non-normal mode is shown as `check (mode)`.
- `sizesFor` tests: it returns the whole matrix when there are no options. With `only.viewports` it returns the named sizes in matrix order.
- `focusVisibility(visiblePoints, total)` tests: it returns `hidden` for 0, `partly-hidden` for some, and `visible` for all sampled points.
- Focus-finding tests: `focus-indicator` findings are accepted per element by the same allowances as layout findings. A hidden `focus-obscured` finding blocks, and an advisory one does not.

## Relationships
- It imports `applyAllowances`, `assertCaseOptions`, `assertReason`, `blockingFindings`, `focusVisibility`, `gateMessage`, `sizesFor` and the `LayoutFinding` type from `scripts/e2e/layout-findings.ts`. That module is the only code under test.
- `scripts/audit/css-invasive/report.ts` is a graph neighbor. This spec does not reference it directly.

## Notes
- The spec relies on allowance selectors matching by element boundary, not by plain string prefix. This is what the sibling-prefix test checks.
- The `viewports` allowance cases use `phone`, `tablet`, `desktop` and `phone-small`.
