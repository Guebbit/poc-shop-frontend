---
source: tests/unit/scripts/e2e/layout-findings.spec.ts
generated_at: 2026-12-14T14:59:40.920615+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/layout-findings.spec.ts

## Purpose
Vitest unit tests for the pure rules in `scripts/e2e/layout-findings.ts`. They cover which findings block, how a case accepts a finding, which reasons are refused, how a gate failure reads, which viewport sizes a case runs at, and how focus visibility is classified.

## Key elements
- `finding(overrides)` — test factory for a blocking `overflow` `LayoutFinding` on `main div.card`, with a rect and detail text.
- `assertReason` tests — accepts a real argument. Refuses `''`, `'x'`, `'too short'` and a `'TODO: …'` placeholder with a "not a reason" error. The error message is also expected to match `layout-sweep.md#opting-out`, a docs pointer.
- `assertCaseOptions` tests — validates the reason on an `only` and on every `allow`, and names the case in the error. A case with `undefined` options passes.
- `applyAllowances` tests:
  - Marks a finding `allowed` with the reason when the check and element match.
  - Also accepts descendants of the named selector.
  - Does not accept a sibling that only shares a prefix (`div.card-wide`).
  - Never accepts a whole check: a different check on the same element still fails.
  - Honors a `viewports` restriction.
  - Keeps accepted findings in the returned list, for the report.
- `blockingFindings` tests — keeps only findings that are blocking and not allowed.
- `gateMessage` tests — the message has the header `[layout <case> @ <size>] N blocking finding(s):` and one line per finding. A line has the check, the mode in parentheses when it is not normal, the selector and the detail.
- `sizesFor` tests — returns the full matrix when there are no options. With `only.viewports` it returns just those sizes, in matrix order.
- `focusVisibility` tests — `0` of N sampled points gives `hidden`, some gives `partly-hidden`, and all gives `visible`.
- "a focus finding" tests — `focus-indicator` findings are accepted by the same allowances as layout findings. A `focus-obscured` finding blocks when blocking and does not when advisory.

## Relationships
- Imports `applyAllowances`, `assertCaseOptions`, `assertReason`, `blockingFindings`, `focusVisibility`, `gateMessage`, `sizesFor` and the `LayoutFinding` type from `scripts/e2e/layout-findings.ts`, which is the only module under test.
- `scripts/audit/css-invasive/report.ts` is a graph neighbor. This spec does not reference it directly.

## Notes
- Allowances match by element, using a selector prefix at element boundaries, and by check. Acceptance is never made for a whole check.
- Accepted findings stay in the list. Only `blockingFindings` drops them.
