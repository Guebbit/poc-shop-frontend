---
source: tests/unit/scripts/lighthouse/baseline.spec.ts
source_sha256: 6959cbbd20691a54b8324cd44c2527bbb3319d86ca80d15bddab41647b136a42
context_sha256: 53b86bc25e7c2f6fe629cc8f91ebf1b39dfe946b16b3f1ca8f459c70be9bb6be
generated_at: 2026-12-14T15:04:39.952814+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/lighthouse/baseline.spec.ts

## Purpose
Unit tests for the `ratchet` function in `scripts/lighthouse/baseline.ts`. They verify the ratchet rule: a committed Lighthouse baseline can only improve, never regress, and its set of cases tracks what is currently declared.

## Key elements
- `environment`: fixed `BaselineEnvironment` fixture (Lighthouse 13.5.0, `Chrome/150`, benchmark index 1000) shared by every test.
- `metrics(overrides)`: builds a `CaseMetrics` with defaults (lcp 1000, fcp 500, tbt 100, si 800, cls 0.05, performance 90) and applies partial overrides.
- `baselineOf(cases)`: builds a `LighthouseBaseline` with a fixed `generatedAt` and the shared environment.
- `apply(current, measured)`: calls `ratchet` with `measured`, declaring exactly the measured case keys and using a fixed timestamp (`2026-02-01T00:00:00.000Z`).
- Test cases in `describe('ratchet')`:
  - **Improvement**: better values (lower `lcp`, higher `performance`) replace the baseline, and `improved` lists `a/b.lcp` and `a/b.performance`.
  - **Regression**: worse values (`lcp`, `cls`, `performance`) leave the baseline unchanged, and `improved` is empty.
  - **New case**: a case not in the baseline is added at its first measured values and listed in `added`.
  - **Dropped case**: a case in the baseline but not among the declared cases is removed and listed in `dropped`.
  - **No baseline**: `undefined` as the current baseline results in all measured cases being `added`.

## Relationships
Imports `ratchet` and the types `BaselineEnvironment`, `CaseMetrics` and `LighthouseBaseline` from `scripts/lighthouse/baseline.ts`. It is the only consumer shown here and exercises that module's public behavior.

## Notes
- `ratchet` is called as `ratchet(current, measured, environment, declaredCases, timestamp)`. Which cases count as "declared" is a separate argument from the measured set. The dropped-case test passes it explicitly, while `apply` derives it from the measured keys.
- Improvements are reported as dotted `case.metric` paths (e.g. `a/b.lcp`).
