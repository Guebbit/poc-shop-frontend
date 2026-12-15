---
source: scripts/lighthouse/summary.ts
source_sha256: d0b8bef3f22ad855ba6b9b7a477298c04a00b83c5b64caa2197433f40ab5ea7e
context_sha256: a17c6c02e33e7eed64ef54c4d82b9bbf7724928e6589cab62dcc3da58a2418ab
generated_at: 2026-12-14T09:45:07.815244+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/summary.ts

## Purpose
Builds the human-readable Markdown summary of a Lighthouse evaluation: one table per run, with timing medians shown against their budgets. The output is meant for the terminal, the report folder and the nightly's step summary. The module is pure (string in, string out, no I/O).

## Key elements
- `renderSummary(evaluation, baseline)` is the only export. It returns a Markdown string made of:
  - a `## Lighthouse` heading;
  - a status line, "Hard set: **green**" when `evaluation.failures` is empty and "**red**" otherwise, plus a note that timing only warns;
  - a table with columns case, LCP, FCP, TBT, SI, CLS and score, one row per entry in `evaluation.medians`;
  - an optional `### Failures` list and an optional `### Warnings` list, each printed only when non-empty.
- `row(id, now, baseline)` (internal) formats one table row. With a baseline entry for the case, each timing cell reads `median / budget`, where budget = baseline value × `TIMING_HEADROOM`. Without one, it shows only the median. CLS is printed to 3 decimals and score to 0 decimals.
- `TIMING` (internal) fixes the timing column order as `lcp`, `fcp`, `tbt`, `si`.

## Relationships
- `./evaluate` supplies the `Evaluation` type (`medians`, `failures`, `warnings`) and the `TIMING_HEADROOM` constant. The constant is used both for the budget cells and in the header text.
- `./baseline` supplies the `CaseMetrics` and `LighthouseBaseline` types, which type the per-case metrics and the optional committed baseline that budgets are computed from.
- `scripts/audit/check-clean.ts`, `scripts/lighthouse/run.ts`, `src/modules/orders/store.ts` and `src/modules/users/store.ts` have no visible interaction with this file.

## Notes
- The status line only reflects `failures`. Timing overruns are described as warnings and never turn the status red.
- Cases that have no baseline entry show bare medians, with no budget to compare against.
