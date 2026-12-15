---
source: tests/unit/scripts/pairing/paired-backend-path.spec.ts
generated_at: 2026-12-14T15:06:19.036866+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/pairing/paired-backend-path.spec.ts

## Purpose
Vitest unit tests for `scripts/pairing/paired-backend-path.ts`, the resolver that tells both halves of the frontend/backend pairing where the other repo lives. The resolver feeds `cypress.config.ts` (`npm --prefix` for `cy.restore()`) and `check-spec-identity.ts` (hashing files under the path). A wrong or silently-wrong answer gives a confusing npm error or a false fork report, so the tests concentrate on how missing, empty, and malformed values are handled.

## Key elements
- **Test setup (`beforeEach`/`afterEach`)**: creates a temp working directory, mocks `process.cwd()` to return it, and stubs `BACKEND_PATH` to `undefined`. The directory is removed after each case. This keeps the checkout's real `.env` from leaking in.
- **`sibling()`**: helper returning `path.resolve(workingDirectory, DEFAULT_BACKEND_PATH)`, the expected sibling default.
- **`writeEnvironmentFile(contents)`**: helper that writes a `.env` into the temp directory.
- **`describe('resolveBackendPath')`**:
  - The sibling default applies when the value is unset, empty, or whitespace-only.
  - Relative overrides resolve against cwd; absolute overrides pass through unchanged; the result is always absolute.
  - `.env` is read directly because `npm run` doesn't load it. Both `KEY=value` and `KEY = value` spellings work.
  - The shell wins over `.env`.
  - The empty `BACKEND_PATH =` from `.env-example` counts as unset.
  - Nothing from `.env` is merged into `process.env`.
- **`describe('resolveLiveResetCommand')`**:
  - Returns `undefined` when `LIVE_RESET_COMMAND` is unset or blank.
  - Substitutes `{backend}` (Node and PHP/composer variants).
  - Substitutes `{describeTo}` with `LIVE_SCENARIO_FILE`.
- **`describe('resolveBackendDemoCommand')`**:
  - Returns `undefined` when `BACKEND_DEMO_COMMAND` is unset or blank.
  - Substitutes `{backend}` and returns argv (an array), not a string.
  - Never yields empty arguments, even with repeated whitespace.
- **`describe('resolveBackendDemoShardLimit')`**: returns a positive integer from `BACKEND_DEMO_SHARD_LIMIT`. Unset, blank, non-numeric, zero, negative, and fractional values all give `undefined`.

## Relationships
- Imports `DEFAULT_BACKEND_PATH`, `LIVE_SCENARIO_FILE`, `resolveBackendPath`, `resolveLiveResetCommand`, `resolveBackendDemoCommand` and `resolveBackendDemoShardLimit` from `scripts/pairing/paired-backend-path.ts`, which is the code under test.
- `tests/cross-cutting/route-name-coupling.spec.ts` is a graph neighbor, but this file doesn't reference it.

## Notes
- The central bug guarded against: `.env-example` declares `BACKEND_PATH =` with no value, so copied `.env` files define it as `''`. Resolving that with `??` would give this repo's own root, and the sibling check would then compare the frontend against itself.
- The reset and demo commands have no fallback. Unset means the step is skipped rather than run against an unchosen backend.
- The demo command returns argv because the backend is spawned without a shell. A shell would swallow the signal that stops it.
- A nonsensical shard limit is treated as unset so that a typo can't forbid every shard.
- Tests that set `LIVE_RESET_COMMAND` or `BACKEND_DEMO_COMMAND` rely on `vi.stubEnv` and do not write `.env` files.
- Its header comment says it mirrors a `paired-frontend-path.test.ts` in the backend repo, which is outside this repo's graph.
