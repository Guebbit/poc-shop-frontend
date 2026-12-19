---
source: scripts/e2e/run-shards.ts
source_sha256: 4eea821315e4f80f919a5eae075c839d1cb3a5e062da12bb60013a1683cbbf56
context_sha256: 36af030f55f53d4df45ddde951aa6f90779b4f20755c51a33a302afa3372283c
generated_at: 2026-12-19T10:51:51.661136+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/run-shards.ts

## Purpose
Worker behind `npm run test:e2e`. It runs the Cypress e2e specs as several parallel `cypress run` shards against ONE built preview server (`vite preview`, not a dev server, so shard count doesn't affect timing). Each shard gets its own seeded in-memory demo backend. Specs are balanced across shards by measured durations. It also supports running a single slice per CI runner.

## Key elements
- **Live-profile guard**: exits with code 2 if `CYPRESS_liveProfile === 'true'`. All shards would reset one shared real database mid-test, so `test:e2e:live` stays sequential.
- **`.env` loading**: calls `process.loadEnvFile()` and ignores a missing file, which is the normal case in CI.
- **`positiveInteger` / `shardCount`**: parse `E2E_SHARDS` and default to 4.
- **`REPO_ROOT`**: two levels up from the file. Its comment warns that one level would match no globs and report success having scheduled nothing.
- **`specs`**: `FUNCTIONAL_SPEC_GLOBS` globbed, converted to posix separators, sorted, and keyed by the full relative path. Basenames collide because every module ships its own `a11y.cy.ts`.
- **Durations**: `resolveSpecSeconds` supplies measured durations. A spec with no recorded duration produces a warning and is weighed at the mean.
- **Empty-match guard**: no specs found means exit 2 rather than a green run that tested nothing.
- **`weighted` / `shards` / `functionalShards`**: `weighSpecs` and `balanceShards` (longest-first onto the least-loaded shard), keeping only non-empty shards.
- **`antibotSpecs`**: `ANTIBOT_SPEC_GLOBS` forms one extra shard that needs a backend with the human-challenge provider on.
- **`sliceRequest` / `sliceShard`**: `E2E_SLICE=<i>/<N>` or `antibot` narrows this process to one slice of the same split the nightly live matrix uses, built with `liveShardFiles`.
- **`ownedFunctionalShards` / `active`**: the shards this process runs. An empty slice, or a shard with no files, exits with code 2.
- **Startup log**: prints the spec and shard counts, the predicted wall-clock, and the sequential estimate.
- **Startup stagger** (comment visible, code beyond the shown excerpt): each shard waits behind the previous one before spawning Cypress. The comment attributes this to cold-cache races on bundling the support file and specs, which produce `Unexpected end of input` or `cy.restore is not a function`.

## Relationships
- `./cypress-spec-globs` provides `FUNCTIONAL_SPEC_GLOBS` and `ANTIBOT_SPEC_GLOBS`. A unit test, `tests/unit/scripts/e2e/cypress-spec-globs.spec.ts`, covers that module.
- `./shard-balancer` provides `weighSpecs` and `balanceShards`.
- `./spec-durations` provides `resolveSpecSeconds`.
- `./live-shard` provides `liveShardFiles` and `parseSliceRequest`, the same partition logic the nightly live matrix uses.
- `./ports` provides `appOriginEnvironment`, `shardBackendPortBase` and `shardSinkPortBase`.
- `./webhook-sink` provides `sinkUrlForPort`.
- `./antibot-backend` provides `ANTIBOT_BACKEND_ENV`.
- `./shard-process` provides `runWatched`.
- `./shard-verdict` provides `countFinishedSpecs` and `judgeShard`.
- `./flaky-report` provides `printFlakyReport` and `resetFlakyReport`.
- `../pairing/paired-backend-path` provides `resolveBackendDemoCommand` and `resolveBackendDemoShardLimit` for booting the paired repo's demo backend.
- `../demo/scratch-directory` provides `createDemoScratchDirectory` and `removeDemoScratchDirectory`.
- `../fail-script` provides `failScript`.
- The imports of `spawn`, `mkdirSync`, `writeFileSync`, and the logger neighbor (`src/infrastructure/utils/logger.ts`) are not exercised in the visible portion.

## Notes
- The design relies on a BUILT bundle. The header reports 4/4 shards green in 153s against a build, versus about 250s and frequent shard failures on a dev server.
- Wall-clock cannot drop below the longest single spec, whatever the shard count.
- Weights come from measured seconds, not file size. Specs that are all `cy.skipUnlessLive()` are nearly free under the demo profile.
- Exit code 2 marks configuration or resolution faults: the live profile, no specs, or an empty slice.
- CI slicing exists because a 4-vCPU runner starves its own shards if it runs the whole suite.
- `E2E_SHARD_BACKEND_PORT_BASE` plus the shard index N sets each shard's backend port.
- Each shard's Cypress carries `CYPRESS_apiUrl`, which the page receives as the runtime `__E2E_API_URL` override.
- Measured durations are appended to the spec-durations report by an `after:spec` hook in the Cypress config, so the weights improve on their own.
