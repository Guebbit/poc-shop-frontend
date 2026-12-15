---
source: scripts/e2e/run-shards.ts
source_sha256: 4eea821315e4f80f919a5eae075c839d1cb3a5e062da12bb60013a1683cbbf56
context_sha256: c1c8d941955bbc1186b8a6bd9cf73d390f927b360979149656adf4b548486410
generated_at: 2026-12-14T09:37:55.332611+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/run-shards.ts

## Purpose
Worker behind `npm run test:e2e`. It runs the Cypress e2e specs as several parallel `cypress run` processes against one built (`vite preview`) bundle, instead of one slow sequential run. Each shard gets its own seeded demo backend with an in-memory Mongo, so `cy.restore()` in one shard cannot disturb another. Balancing is done locally, without Cypress Cloud.

## Key elements
- **Live-profile guard**: exits with code 2 if `CYPRESS_liveProfile === 'true'`. Live has one shared real database, so it stays sequential via `test:e2e:live`.
- **`positiveInteger` / `shardCount`**: shard count comes from `E2E_SHARDS` and defaults to 4.
- **Spec discovery**: `globSync(FUNCTIONAL_SPEC_GLOBS, { cwd: REPO_ROOT })`. Paths are normalised to posix separators and sorted, and each spec is keyed by its full relative path rather than its basename.
- **Duration weighting**: `resolveSpecSeconds` returns measured durations plus an `unmeasured` list. Unmeasured specs trigger a warning and are weighed at the mean by `weighSpecs`.
- **Balancing**: `balanceShards(weighted, shardCount)` does longest-first (LPT) assignment onto the least-loaded shard. Only shards that hold specs are kept (`functionalShards`).
- **Antibot shard**: specs matching `ANTIBOT_SPEC_GLOBS` form one extra shard, which needs a backend with the human-challenge provider on.
- **`E2E_SLICE`** (`parseSliceRequest`, `sliceShard`): in CI, a job runs only slice `i/N` of the balanced split (via `liveShardFiles`), or only the `antibot` run.
- **`active`**: the final list of shards to run, each tagged `antibot: true/false`. The run exits 2 if it is empty or any shard has no files. The run then logs the spec count and predicted wall-clock against sequential time.
- **Stagger delay**: a comment block explains that each shard waits behind the previous one before spawning Cypress. The cause is a Cypress cold-cache bundling race, seen on the first sharded run after a support file changed. The remainder of the file is not visible here.

## Relationships
- `scripts/e2e/cypress-spec-globs.ts`: supplies `FUNCTIONAL_SPEC_GLOBS` and `ANTIBOT_SPEC_GLOBS`.
- `scripts/e2e/shard-balancer.ts`: `weighSpecs` and `balanceShards`.
- `scripts/e2e/spec-durations.ts`: `resolveSpecSeconds`, which supplies the measured durations.
- `scripts/e2e/live-shard.ts`: `liveShardFiles` and `parseSliceRequest`. This is the same split the nightly live matrix uses.
- `scripts/e2e/shard-process.ts` (`runWatched`) and `scripts/e2e/shard-verdict.ts` (`countFinishedSpecs`, `judgeShard`): imported for running shards and deciding their results.
- `scripts/e2e/ports.ts` (`appOriginEnvironment`, `shardBackendPortBase`, `shardSinkPortBase`), `scripts/e2e/webhook-sink.ts` (`sinkUrlForPort`) and `scripts/e2e/antibot-backend.ts` (`ANTIBOT_BACKEND_ENV`): imported for per-shard ports, webhook sink URLs and antibot backend environment.
- `scripts/e2e/flaky-report.ts`: `printFlakyReport` and `resetFlakyReport`.
- `scripts/pairing/paired-backend-path.ts`: `resolveBackendDemoCommand` and `resolveBackendDemoShardLimit`, used to locate and limit the paired repo's `npm run demo` backend.
- `scripts/demo/scratch-directory.ts`: creates and removes per-run scratch directories.
- `scripts/fail-script.ts`: `failScript`.
- `docs/reference/tests-e2e.md` documents this suite.
- `scripts/demo/run-backend.ts` is related through the demo backend, but its use is not visible in the shown portion.

## Notes
- `REPO_ROOT` is two levels up from the file (`import.meta.dirname/../..`). One level up would make every glob match nothing, and the run would report success with no specs scheduled.
- An empty spec match is treated as a fatal fault (exit 2), not an empty suite, so the gate cannot go green having tested nothing.
- Wall-clock cannot go below the longest single spec, whatever the shard count.
- Weights are measured durations, not file size, because specs made of `cy.skipUnlessLive()` cases are cheap regardless of length.
- `process.loadEnvFile()` loads `.env` if present. A missing file is ignored, which is normal in CI.
- Under `E2E_SLICE`, the antibot run is included only when no slice is requested or the request is `antibot`. Slice mode runs the chosen slice as a single local shard.
