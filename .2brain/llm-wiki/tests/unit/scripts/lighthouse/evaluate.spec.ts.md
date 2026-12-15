---
source: tests/unit/scripts/lighthouse/evaluate.spec.ts
source_sha256: c00429047d24194244c1201de1fb63881ac6f91bfaa3834306f19fe453600bdc
context_sha256: 7057e7df0b0dbeac2342e310898ee094ecbbe441a59246ea9302e169d948c6fa
generated_at: 2026-12-14T15:04:57.379370+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/lighthouse/evaluate.spec.ts

## Purpose
Vitest unit tests for `scripts/lighthouse/evaluate.ts`. They pin down which Lighthouse findings fail the audit run, which only warn, and how medians are computed across repeated runs of a case.

## Key elements
- **Fixtures**
  - `PASS` / `FAIL`: binary `AuditResult` constants.
  - `report(overrides)`: builds a trimmed Lighthouse `Report` that passes everything. Overrides cover audits, LCP, CLS, final URL, network requests, benchmark index and `runtimeError`. It includes best-practices audits (one with weight 0) and SEO audits.
  - `caseOf(rules, ...runs)`: builds a `CaseRuns`.
  - `run(runs, {baseline, site, mode})`: wraps `evaluate` and defaults to `compare` mode, no baseline and no site exceptions.
  - `atCls(cls)`: evaluates a case whose three runs all have the given CLS.
- **`median`**: tests the odd count (middle value) and even count (average of the two middle values).
- **`evaluate · the hard set`**: failure behaviour.
  - A fully passing page gives no failures.
  - A failed weighted best-practices audit fails, and a weight-0 one is ignored.
  - A failed named performance audit (e.g. `unsized-images`) fails.
  - SEO audits are asserted only when the case has `seo: true`.
  - A failure counts only when it hits more than half the runs.
  - Ending on the `/login` URL, a `runtimeError`, or a failed `http-status-code` all fail.
- **`evaluate · nothing leaves the machine`**: a request to an outside host fails, even one that was blocked. Loopback hosts (`127.0.0.1`, `[::1]`) and `data:` URLs are allowed.
- **`evaluate · exceptions`**
  - A case exception excuses a failing audit.
  - A case exception whose audit passed in every run is reported as a stale failure.
  - A site-wide exception excuses the audit everywhere. It becomes a stale failure once it passes in every case.
- **`evaluate · timing only warns`**
  - LCP above baseline × 1.4 warns but never fails. At 1400 ms against a 1000 ms baseline it stays quiet.
  - A case with no baseline gets a warning.
  - A benchmark index that moved by more than a quarter warns that timings "are not comparable".
  - Median CLS above 0.1 warns, but exactly 0.1 does not, and CLS never fails.
  - In `measure` mode every failure becomes a warning.
  - A report-only insight (`unused-javascript`) warns without failing.
- **`closestToMedian`**: returns the index of the run nearest the median LCP.

## Relationships
- `scripts/lighthouse/evaluate.ts`: the module under test. The file imports `evaluate`, `median`, `closestToMedian` and the types `AuditResult`, `CaseRuns` and `Report` from it.
- `scripts/lighthouse/baseline.ts`: supplies the `LighthouseBaseline` type, used to build the in-test baseline (`generatedAt`, `environment`, per-case `lcp`/`fcp`/`tbt`/`si`/`cls`/`performance`).

## Notes
- `evaluate` returns `{ failures, warnings }` as human-readable strings. The tests assert exact message formats such as `x/y: is-on-https failed`.
- The test baseline's LCP is 1000 ms, which gives the 1400 ms warning threshold used in the tests.
