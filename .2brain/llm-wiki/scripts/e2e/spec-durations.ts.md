---
source: scripts/e2e/spec-durations.ts
source_sha256: 9540194ac212ea1bc4bd45bd9b8d6969f4b475dfdf7b15d2e719e6293031475e
context_sha256: d11c3622511f2bdd09e9cda1449b327d6bef1046330da9d4d39e3fe5b0ffb628
generated_at: 2026-12-19T10:52:33.129494+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/spec-durations.ts

## Purpose
Supplies per-spec measured durations to the e2e shard balancer, keyed by each spec's full repo-relative path rather than its basename. Cypress processes append measured durations to a JSONL report on every run. The file also reads a committed table of median weights per session mode, and it resolves the final seconds-per-spec map the balancer uses.

## Key elements
- `SPEC_DURATIONS_FILE`: `reports/e2e/durations.jsonl` (gitignored). Every Cypress process appends to it.
- `SpecDuration`: the `{ spec, seconds }` entry shape.
- `recordSpecDuration(entry, file?)`: creates the directory if needed, then appends one JSON line with `appendFileSync`. A short single append avoids interleaved half-lines when several shards write at once.
- `readSpecDurations(file?)`: reads the report into a `spec -> seconds` map. The last entry for a spec wins, and unparseable lines are skipped. It returns `{}` if the file is missing.
- `SPEC_SECONDS_FILE`: the committed weights file, located next to this module.
- `SESSION_MODES`, `SessionMode`, `SpecSecondsFile`: the modes `jwt` and `cookie`, and a committed file with one table per mode.
- `currentSessionMode(env?)`: returns `cookie` only when `E2E_SESSION_MODE === 'cookie'`. Otherwise it returns `jwt`.
- `readCommittedSpecSeconds(mode?, file?)`: returns the committed table for one mode, or `{}` if the file is missing.
- `withModeSeconds(current, mode, medians)`: returns the weights file with one mode's table replaced. The other mode's table is untouched, and missing modes default to `{}`.
- `medianSpecSeconds(file?, only?)`: computes the median seconds per spec across every recorded run. It rounds to whole seconds and sorts keys for stable diffs. The optional `only` set filters specs.
- `resolveSpecSeconds(files, recorded?, committed?)`: returns `{ seconds, unmeasured }`. Priority is this checkout's recordings, then committed medians, then the hand-written `SECONDS` table looked up by the spec's basename with the Cypress spec extension removed. A value that is missing or `<= 0` counts as unmeasured.

## Relationships
- `shard-balancer.ts`: provides the `SECONDS` fallback table, keyed by basename. The balancer consumes the resolved weights, and specs listed in `unmeasured` are weighed at the mean.
- `run-shards.ts`: looks up weights by full spec path using this module.
- `cypress.config.ts`: its `after:spec` hook calls `recordSpecDuration` with the spec's measured duration. It reads `E2E_SESSION_MODE` the same way `currentSessionMode` does.
- `write-spec-seconds.ts`: refreshes the committed weights file from the recorded durations. It is the writer that `readCommittedSpecSeconds` refers to, and it presumably uses `medianSpecSeconds` and `withModeSeconds`.
- `print-live-shard.ts`: sits next to this module in the graph. Its `live-shard.spec.ts` test is also a neighbor.
- Unit tests: `spec-durations.spec.ts` covers this module. `live-shard.spec.ts` and `waves.spec.ts` are also neighbors in the graph.
- `scripts/lighthouse/evaluate.ts`: a graph neighbor. This file shows no direct interaction with it.

## Notes
- `jwt` and `cookie` medians are separate machines' timings and are never pooled. A refresh in one mode must not touch the other.
- `medianSpecSeconds` uses the median rather than the latest value, so one slow run (cold runner, retry) doesn't move a weight. `readSpecDurations` instead takes the latest entry.
- A recorded 0 s is treated as no measurement, because a spec that skipped itself would otherwise get zero weight.
- The JSON is cast to `SpecDuration` without validation. The code relies on this module being the report's only writer.
- `readCommittedSpecSeconds` returns `undefined` rather than `{}` if the file exists but lacks the requested mode's key.
