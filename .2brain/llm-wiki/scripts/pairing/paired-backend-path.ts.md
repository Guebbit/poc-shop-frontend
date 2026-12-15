---
source: scripts/pairing/paired-backend-path.ts
generated_at: 2026-12-14T09:47:18.488284+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/pairing/paired-backend-path.ts

## Purpose
Single source of truth for how this frontend repo locates and drives its paired backend checkout. It resolves the backend path and reads the environment-driven commands (live reset, demo boot) and the demo shard limit, so every consumer agrees on which backend it means and none has to load `.env` itself.

## Key elements
- `DEFAULT_BACKEND_PATH` — `'../boilerplate-node-backend'`, the sibling-checkout default (the repository name).
- `resolveBackendPath()` — returns an absolute path. First non-empty value wins: `process.env.BACKEND_PATH`, then `BACKEND_PATH` from the cwd's `.env`, then the default. Values are trimmed, and empty counts as unset.
- `LIVE_SCENARIO_FILE` — absolute path of `reports/e2e/scenario.json` (under the git-ignored `reports/`). The live reset writes the seeded-scenario JSON there and a scenario reader consumes it afterwards.
- `resolveLiveResetCommand()` — returns the `LIVE_RESET_COMMAND` string, or `undefined` when unset or empty. It substitutes `{backend}` with the resolved backend path and `{describeTo}` with `LIVE_SCENARIO_FILE`.
- `resolveBackendDemoCommand()` — returns `BACKEND_DEMO_COMMAND` as a `readonly string[]`, split on whitespace, or `undefined` when unset or empty. It substitutes `{backend}`.
- `resolveBackendDemoShardLimit()` — returns `BACKEND_DEMO_SHARD_LIMIT` as a positive integer, or `undefined` (unbounded). Invalid values count as unset, not zero.
- `backendPathFromEnvironmentFile()` — internal helper. It reads `BACKEND_PATH` from `.env` in `process.cwd()` using `util.parseEnv`, and returns `undefined` if there is no file.

## Relationships
- `cypress.config.ts` — per the doc comments, it uses the backend path for the command it runs to reset the live backend. The live reset command and scenario file serve that same reset flow.
- `scripts/pairing/check-spec-identity.ts` — shares `DEFAULT_BACKEND_PATH` with the Cypress config, per the doc comments, so the two cannot disagree about the backend.
- `scripts/demo/run-backend.ts` — the demo command that `npm run backend:demo` runs is defined by `resolveBackendDemoCommand()`.
- `scripts/e2e/run-shards.ts` — the shard limit is the kind of value a shard runner would bound against. The code itself does not show this.
- `tests/unit/scripts/pairing/paired-backend-path.spec.ts` — the unit spec for this module.
- `scripts/pairing/spec-identity.ts` and `scripts/docs/check-references.ts` are graph neighbors. Nothing in this file shows a direct interaction with them.

## Notes
- Empty values are deliberately treated as unset, because `.env-example` declares `BACKEND_PATH =` with no value. Resolving `''` would give the frontend's own root, and the sibling check would then compare the repo against itself.
- `npm run` does not load `.env`, which is why this file reads it directly. `parseEnv` is used instead of `process.loadEnvFile()` so that nothing is merged into the environment of spawned processes.
- A missing `.env` is checked with `existsSync` rather than caught, since CI has none.
- Neither command resolver hardcodes a runner. The Node backend uses npm scripts and the PHP twin uses `composer ...`; both spellings live in `.env-example`, and nothing here guesses.
- The demo command is split on whitespace, not run through a shell, so signals reach the server itself and not a wrapping shell. Quoted arguments are therefore not supported.
- Substitution uses replacer functions, so `$` sequences in paths are not interpreted.
- `resolveBackendPath()` returns a path whether or not anything exists there.
