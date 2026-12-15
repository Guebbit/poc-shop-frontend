---
source: src/modules/account/tests/development-block.spec.ts
source_sha256: 24c0e51d631f5ddac4ac86211bed98dd57bf8dd7e24dc9e4593d5e3ab12e7454
context_sha256: 24b4f9d499f10101c043d4fcefe1e7a60ccf88dfab24c9d85ea81e5998a043c9
generated_at: 2026-12-14T10:20:20.501176+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/development-block.spec.ts

## Purpose
Vitest spec for the account module's block in the development panel. It checks that the block's session line reports what the public config API actually answered, and falls back to an explicit "unknown" when the API has not answered.

## Key elements
- `sessionLine`: the first entry in `accountModule.devBlocks` (flattened across all blocks' `lines`) that has a `detail` property. This is the one line carrying a live fact.
- `afterEach(resetConfig)`: clears the loaded config between tests.
- Test "says the answer is unknown until the API has answered": with no config loaded, `sessionLine.detail()` returns `'unknown: the API did not answer'`.
- Test "says the session mode the API reported": overrides `GET */config` with an MSW handler returning `configAnswer({ session: { mode: 'cookie', lifetimeSeconds: {...} } })`, awaits `loadConfig()`, then expects `detail()` to return `'cookie'`.

## Relationships
- `src/modules/account/module.ts`: provides the default export `accountModule`, whose `devBlocks` supply the line under test.
- `tests/support/unit/msw-server.ts`: provides the shared MSW `server`, which the second test uses to override the `/config` response.
- `tests/support/unit/config-answer.ts`: provides `configAnswer(...)`, which builds the config response body from the overrides given.

## Notes
- `sessionLine` is optional-chained throughout. If `devBlocks` has no line with a `detail`, `sessionLine` is `undefined`, so the assertions compare `undefined` and fail rather than throw.
- The first test depends on config being reset. `resetConfig` after each test keeps the tests independent.
