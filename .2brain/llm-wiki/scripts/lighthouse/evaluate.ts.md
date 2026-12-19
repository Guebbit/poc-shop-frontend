---
source: scripts/lighthouse/evaluate.ts
source_sha256: e73839749c7fc6610124eaeb7d80421bd720332f2ddd52010f2d8c0aed2a8a48
context_sha256: b1c0314a716f4ef7b368e996ebb86e8ae35377b648ee5503a1c6d8de36a21def
generated_at: 2026-12-19T10:53:47.525271+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/evaluate.ts

## Purpose
Pure (no I/O) evaluation of Lighthouse reports for every case. It turns the raw runs into hard failures, report-only warnings and per-case median metrics. It implements decision D3: structure and audit failures gate the run, while timing and CLS only produce warnings.

## Key elements
- `evaluate(input)`: the entry point. It takes `runs`, the `baseline`, `siteExceptions` and `mode`, and returns an `Evaluation` (`failures`, `warnings`, `medians`).
- Types: `AuditResult` and `Report` are the slices of the Lighthouse result this file reads. `CaseRuns` holds a case's `rules` and its `runs`. `Mode` is `'compare' | 'measure'`. `Evaluation` is the result shape.
- Constants:
  - `CLS_LIMIT` (0.1).
  - `TIMING_HEADROOM` (1.4): a timing median may reach this multiple of its baseline before it warns.
  - `BENCHMARK_TOLERANCE` (0.25).
  - `HARD_PERFORMANCE_AUDITS`: `viewport-insight`, `font-display-insight` and `unsized-images`.
  - `REPORT_ONLY_AUDITS`: image delivery, unused JS, legacy JS, render-blocking, bf-cache and total byte weight.
- `median(values)`: the middle value, or the mean of the two middle values.
- `passed(report, id)`: true if the audit is missing, `notApplicable`, `manual` or `informative`, or if its score is at least 0.9.
- `mediansOf(runs)`: medians of lcp, fcp, tbt, si, cls and performance (the category score × 100).
- `foreignRequests(report)`: URLs in `network-requests` whose host is not in `LOOPBACK_HOSTS`. Data, blob, about and chrome schemes and non-URLs are ignored.
- Internal helpers:
  - `structuralFailures` flags a runtime error, a failed `http-status-code`, ending on `/login`, or a request that left the machine.
  - `auditFailures` fails hard audits that fail in most runs and are not excepted. It also fails stale exceptions that passed in every run.
  - `shiftWarning`, `timingWarnings`, `benchmarkWarning` and `insightWarnings` produce the warnings.
  - `hardAudits` combines the weighted `best-practices` audits, the `seo` audits when `rules.seo === true`, and `HARD_PERFORMANCE_AUDITS`.

## Relationships
- `./baseline`: supplies the types `LighthouseBaseline`, `CaseMetrics` and `BaselineEnvironment`. Medians are compared against the baseline's per-case metrics and environment benchmark.
- `./chrome`: supplies `LOOPBACK_HOSTS`, which `foreignRequests` uses to tell local requests from foreign ones.
- `tests/support/lighthouse/case`: supplies the `CaseRules` type (name, `seo`, `exceptions`).
- The other `scripts/lighthouse/*` files (`collect`, `run`, `summary`) are the likely producers and consumers of reports and `Evaluation`. The visible content does not show how they use this file.

## Notes
- Hard audits are read from the report's own weighted `best-practices` (and optionally `seo`) `auditRefs`, so the list is not hard-coded.
- An audit counts as failed only when it fails in more than half the runs (`failsMostly`). Stale exceptions are the opposite: they fail only when the audit passed in every run.
- `evaluate` also fails on stale site-wide exceptions. The visible code starts this check, and the file continues beyond it.
- CLS is warning-only despite its name. The comment explains that it flaps with load timing, so it is not gated until a baseline from the pinned CI image shows it is stable.
- Timing warnings need a baseline entry. A case without one gets a "no baseline for this case" warning.
- `benchmarkWarning` flags a machine whose benchmark differs from the baseline's by more than 25%, because timings are then not comparable.
- The `Mode` doc says `measure` turns every failure into a warning. That conversion is not in the visible part of `evaluate`.
