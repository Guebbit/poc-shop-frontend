---
source: src/modules/antibot/tests/development-block.spec.ts
source_sha256: 327ff2cd99d515302e013b7c9f548af5ee3298925b718cbde9eb1905d27cf0ea
context_sha256: 78605714f2091d8d7d1fd514346ca7a1aadbe5ee3415d8600c27f4c9a23ae997
generated_at: 2026-12-14T10:43:00.814449+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/tests/development-block.spec.ts

## Purpose
Vitest spec checking the provider line of the antibot module's human-check block in the development panel. The line reads the public config, so it must report what the API actually answered rather than a guess.

## Key elements
- `providerLine`: the first line found in `antibotModule.devBlocks` (flattened across blocks' `lines`) that has a `detail` property. It is the only line in the block carrying a live fact.
- `afterEach(resetConfig)`: clears the loaded config between tests.
- Test 1: before any config load, `providerLine.detail()` returns `'unknown: the API did not answer'`.
- Test 2: with MSW serving `GET */config` from `configAnswer()`, then `await loadConfig()`, `detail()` returns `'none; identity budgets always on; email policy: off'`.

## Relationships
- `src/modules/antibot/module.ts`: provides the default export `antibotModule`, whose `devBlocks` supplies the line under test.
- `tests/support/unit/msw-server.ts`: provides the shared MSW `server`, onto which the test registers a `/config` handler.
- `tests/support/unit/config-answer.ts`: provides `configAnswer()`, the fake config payload returned by the mocked endpoint.

## Notes
- `providerLine` is resolved once at module load and may be `undefined`. The optional chaining then makes the assertions fail rather than throw.
- Test order is independent of the config state because `resetConfig` runs after each test. The "unknown" case relies on no config being loaded.
