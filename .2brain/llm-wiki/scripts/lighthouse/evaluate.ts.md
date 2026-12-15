---
source: scripts/lighthouse/evaluate.ts
source_sha256: e73839749c7fc6610124eaeb7d80421bd720332f2ddd52010f2d8c0aed2a8a48
context_sha256: f523e34ffa8258df38ca567ecca66126477d2854bc5c922738ea56890339e829
generated_at: 2026-12-14T09:44:13.038484+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/evaluate.ts

## Purpose
Pure (no I/O) evaluation step of the Lighthouse tooling. It takes the Lighthouse reports from every run of every case and turns them into hard failures, report-only warnings, and per-metric medians. It encodes decision D3 (documented in `docs/understand/tours.md`): structure and audit failures gate the run, while timing and CLS are warnings.

## Key elements
- `evaluate(input)`: the entry point. Takes `{ runs, baseline, siteExceptions, mode }` and returns an `Evaluation` (`failures`, `warnings`, `medians`). For each case it merges site-wide and case exceptions, computes medians, and collects failures and warnings. It also flags site-wide exceptions that no case needed (stale).
- Types: `AuditResult` and `Report` (the slice of a Lighthouse `lhr` that is read), `CaseRuns` (a case's `CaseRules` plus its reports), `Mode` (`'compare' | 'measure'`), `Evaluation`.
- Constants:
  - `CLS_LIMIT` = 0.1
  - `TIMING_HEADROOM` = 1.4
  - `BENCHMARK_TOLERANCE` = 0.25
  - `HARD_PERFORMANCE_AUDITS`: `viewport-insight`, `font-display-insight`, `unsized-images`
  - `REPORT_ONLY_AUDITS`: `image-delivery-insight`, `unused-javascript`, `legacy-javascript-insight`, `render-blocking-insight`, `bf-cache`, `total-byte-weight`
- `median(values)`: the middle value, or the mean of the two middle values.
- `passed(report, id)`: true if the audit is missing, `notApplicable`, `manual` or `informative`, or its score is at least 0.9.
- `mediansOf(runs)`: medians of `lcp`, `fcp`, `tbt`, `si`, `cls` and `performance` (category score × 100). A missing audit counts as 0.
- `foreignRequests(report)`: URLs in the `network-requests` audit whose host is not in `LOOPBACK_HOSTS`. `data:`, `blob:`, `about:` and `chrome:` URLs and non-URL strings are ignored.
- Internal helpers:
  - `structuralFailures`: flags runtime errors, a failed `http-status-code`, ending on `/login`, and foreign requests.
  - `auditFailures`: fails an audit that failed in more than half the runs and has no exception, and flags exceptions that passed in every run.
  - `hardAudits`: the weighted `best-practices` audits, the weighted `seo` audits when `rules.seo === true`, and `HARD_PERFORMANCE_AUDITS`. The weighted lists are read from the first report.
  - `shiftWarning`, `timingWarnings`, `benchmarkWarning`, `insightWarnings`: build the warning rows.

## Relationships
- Imports `LOOPBACK_HOSTS` from `./chrome` to decide which request hosts are local.
- Imports the types `BaselineEnvironment`, `CaseMetrics` and `LighthouseBaseline` from `./baseline`. Timing warnings and the benchmark check compare against that committed baseline.
- Imports the `CaseRules` type from `tests/support/lighthouse/case`.
- Its use of the neighbors `collect.ts`, `run.ts` and `summary.ts` is not visible in the shown content. The docstrings imply an orchestrating run supplies the reports and consumes the `Evaluation`.

## Notes
- A median over runs is used for metrics. Audit failures use a majority rule (failed in more than half of the runs).
- CLS is a warning only. The source says it flaps with load timing, so it stays report-only until a baseline taken in the pinned CI image shows it is stable.
- Timing warns when a metric exceeds the baseline × 1.4. Performance warns when it falls below baseline ÷ 1.4. A case with no baseline gets a "no baseline for this case" warning.
- If the machine's median `benchmarkIndex` differs from the baseline's by more than 25%, a warning says timings are not comparable.
- `Mode` is documented as `compare` failing on hard findings and `measure` turning every failure into a warning. The part of `evaluate` that applies it is outside the shown content.
- Stale exceptions are failures, so exceptions must be removed once the audit passes.
