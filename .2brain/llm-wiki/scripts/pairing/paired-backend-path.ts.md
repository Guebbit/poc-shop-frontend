---
source: scripts/pairing/paired-backend-path.ts
source_sha256: a29d331f48481b7b733203fbb4b2a2efaca7e477e825ca7718152c794e26a9f2
context_sha256: f314304e96c9900948ffe8c2b971186c0405149f1d25ffec544643a07cd4944e
generated_at: 2026-12-19T10:56:25.638658+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/pairing/paired-backend-path.ts

## Purpose

Single source of truth for how this frontend repo locates and drives its paired backend checkout (e.g. `boilerplate-node-backend`). It resolves the backend path, the live-profile reset command, the demo-boot command, and the demo shard ceiling, so every consumer reads the same values and can't silently disagree about which backend they mean.

## Key elements

- `DEFAULT_BACKEND_PATH` (`'../boilerplate-node-backend'`): the sibling-checkout default, named after the repository.
- `resolveBackendPath()`: returns an absolute path. The first non-empty value wins, in this order: `BACKEND_PATH` in `process.env`, then `BACKEND_PATH` in the working directory's `.env` file, then the default. Values are trimmed.
- `LIVE_SCENARIO_FILE`: absolute path to the scenario JSON file under `reports/e2e/`. The live reset writes the seeded-scenario description there, and `cy.scenario()` reads it back. The JSON has the same shape that `GET /__test/scenario` serves.
- `resolveLiveResetCommand()`: returns the trimmed `LIVE_RESET_COMMAND` string, or `undefined` if it is unset or empty. It substitutes `{backend}` with the resolved backend path and `{describeTo}` with `LIVE_SCENARIO_FILE`.
- `resolveBackendDemoCommand()`: returns `BACKEND_DEMO_COMMAND` as a whitespace-split `string[]`, or `undefined` if it is unset or empty. It substitutes `{backend}`.
- `resolveBackendDemoShardLimit()`: returns `BACKEND_DEMO_SHARD_LIMIT` as a positive integer, or `undefined` for no ceiling.
- `backendPathFromEnvironmentFile()` (private): reads `BACKEND_PATH` from the working directory's `.env` using `util.parseEnv`, and only if the file exists.

## Relationships

- `cypress.config.ts` and `scripts/pairing/check-spec-identity.ts` share `DEFAULT_BACKEND_PATH` and the resolved backend path. The source comment names these two. The Cypress config passes the path to an `npm --prefix ...` command for the live restore step.
- `scripts/demo/run-backend.ts` boots the backend with the demo command (`npm run backend:demo`).
- `scripts/e2e/run-shards.ts` is related through the graph. The shard limit exists to cap how many demo backends can run at once.
- `scripts/docs/check-references.ts` is related through the graph. The file shows no direct interaction with it.
- `tests/unit/scripts/pairing/paired-backend-path.spec.ts` is the unit spec for this module.

## Notes

- Empty values count as unset. `.env-example` declares `BACKEND_PATH =` with no value, so a plain `??` would resolve to the repo's own root. The same rule applies to `LIVE_RESET_COMMAND` and `BACKEND_DEMO_COMMAND`.
- `.env` is read directly because `npm run` doesn't load it. `parseEnv` is used instead of `process.loadEnvFile()` so nothing is merged into the environment of spawned processes. A missing `.env` is normal (CI has none), so the code checks for the file rather than catching an error.
- The reset and demo commands are deliberately not hardcoded. The TypeScript and PHP backends run them through different runners (npm scripts vs `composer`), and the spellings live in `.env-example`.
- The demo command is split on whitespace, not run through a shell. This keeps signals going to the server process itself and not to an intervening shell. Arguments containing spaces therefore can't be quoted.
- `resolveBackendPath()` doesn't check that anything exists at the resolved path.
- The path-resolving functions use `process.cwd()` and `process.env` at call time, not at import time. `LIVE_SCENARIO_FILE` is the exception: it is fixed when the module loads.
- An invalid `BACKEND_DEMO_SHARD_LIMIT` (non-integer, zero or negative) is treated as unset, not as zero.
