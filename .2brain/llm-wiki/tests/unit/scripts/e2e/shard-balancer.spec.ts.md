---
source: tests/unit/scripts/e2e/shard-balancer.spec.ts
source_sha256: 95178536e2960f95f979d847a1350605506eeccfb90e0d8ff6cc5c1f43141986
context_sha256: d12bccb992bde4a97f05d10b29d742cdd44913df2c086bb46fa00632d1b52712
generated_at: 2026-12-14T15:00:56.348399+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/shard-balancer.spec.ts

## Purpose
Vitest unit tests for the LPT (longest-processing-time) shard balancer used by `scripts/e2e/run-shards.ts`. The tests run against small hand-built duration tables instead of the real timings, so the properties being checked stay readable regardless of the measured numbers.

## Key elements
- `spec(file, key = file)` — local helper that builds a `Spec` (`{ file, key }`).
- `describe('weighSpecs')` — checks that:
  - a known spec gets its measured duration as its weight;
  - an unknown spec gets the mean of the known durations (40 and 20 give 30);
  - results are sorted heaviest first.
- `describe('balanceShards')` — checks that:
  - a spec heavier than all the others combined is placed alone (50 vs 10+10 on 2 shards gives loads `[50, 20]`);
  - four equal specs split evenly (`[20, 20]`);
  - extra shards stay empty (`{ files: [], load: 0 }`) when there are more shards than specs;
  - a shard count of 0 with no specs returns `[]`.
- `describe('SECONDS — the real timing table')` — sanity guard on the real exported table. It must have more than 5 entries and only positive values, so the tests above can't pass vacuously against an empty or degenerate table.

## Relationships
Imports `SECONDS`, `weighSpecs`, `balanceShards` and the `Spec` type from `scripts/e2e/shard-balancer.ts`, the only module under test. Only the `SECONDS` tests use real data. The `weighSpecs` and `balanceShards` tests pass in their own inputs.

## Notes
- `weighSpecs` looks durations up by `Spec.key`, not by `file`. The `spec` helper defaults the key to the file, but most tests override it.
- The expected `weighSpecs` output is `{ file, weight }` objects, and `balanceShards` returns `{ files, load }` per shard.
