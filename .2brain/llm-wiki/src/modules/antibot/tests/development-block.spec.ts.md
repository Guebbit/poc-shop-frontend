---
source: src/modules/antibot/tests/development-block.spec.ts
source_sha256: 327ff2cd99d515302e013b7c9f548af5ee3298925b718cbde9eb1905d27cf0ea
context_sha256: 78605714f2091d8d7d1fd514346ca7a1aadbe5ee3415d8600c27f4c9a23ae997
generated_at: 2026-12-19T11:18:58.509325+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/tests/development-block.spec.ts

## Purpose
Vitest spec for the human-check (antibot) block shown in the development panel. It checks that the block's provider line reports what the public config API actually answered, not a guess. Before the API answers, the line says so explicitly.

## Key elements
- `providerLine`: the one line in `antibotModule.devBlocks` that has a `detail` function. It is found by flattening every block's `lines` and picking the first with a `detail` property.
- `afterEach(resetConfig)`: clears the loaded config after each test so tests stay independent.
- Test "unknown until the API has answered": with no config loaded, `providerLine.detail()` returns `'unknown: the API did not answer'`.
- Test "provider and email policy the API reported": mocks `GET */config` with `configAnswer()`, awaits `loadConfig()`, then expects `'none; identity budgets always on; email policy: off'`.

## Relationships
- `src/modules/antibot/module.ts`: provides the default export `antibotModule` and its `devBlocks`, which are the subject under test.
- `tests/support/unit/msw-server.ts`: provides the shared MSW `server`, which the second test uses to override the `/config` handler.
- `tests/support/unit/config-answer.ts`: provides `configAnswer()`, which builds the JSON body of the mocked `/config` response.

## Notes
- The expected strings are tied to the defaults in `configAnswer()`. A default change there (provider, email policy) will change the second test's expectation.
- `providerLine` is resolved once at module load. Each test calls its `detail()` function lazily, so it reads the current config at call time.
- The per-test handler added to the MSW server is not reset in this file, so any reset of MSW handlers must happen in shared setup.
