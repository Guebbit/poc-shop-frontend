---
source: tests/unit/scripts/pairing/paired-backend-path.spec.ts
source_sha256: cfbda30ad3d295ca6c5153b12a5f61957d5b457bd52d93da39e4e7269b4e69d3
context_sha256: 962377654c46b7bb2afa713c2a391c2c9a83b094ae9a423fed2f34326ca729b5
generated_at: 2026-12-19T12:30:41.164419+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/pairing/paired-backend-path.spec.ts

## Purpose
Vitest unit tests for `scripts/pairing/paired-backend-path.ts`, the resolver that tells both halves of the frontend/backend pairing where the other repo lives. Two callers depend on it: `cypress.config.ts` (shells into the path with `npm --prefix` for `cy.restore()`) and `check-spec-identity.ts` (hashes files under it). The tests focus on how a missing or empty value is handled, because a wrong answer causes a confusing npm error in one caller and a false "fork" report in the other. The file header notes it mirrors a `paired-frontend-path` test in the paired backend repo.

## Key elements
- **Test setup**: `beforeEach` creates a temp directory with `mkdtempSync`, mocks `process.cwd()` to return it, and stubs `BACKEND_PATH` to `undefined`. `afterEach` deletes the directory.
- **`sibling()`**: returns `path.resolve(workingDirectory, DEFAULT_BACKEND_PATH)`, the expected sibling-directory default.
- **`writeEnvironmentFile(contents)`**: writes a `.env` file into the temp directory.
- **`describe('resolveBackendPath')`**:
  - Falls back to the sibling default when the variable is unset, empty, or whitespace-only. It must not resolve to the current repo.
  - Resolves a relative override against the working directory and returns an absolute override unchanged. It always returns an absolute path.
  - Reads `BACKEND_PATH` from `.env`, including the `BACKEND_PATH = value` spelling with spaces.
  - Lets the shell value win over `.env`.
  - Treats the empty `BACKEND_PATH =` declaration from `.env-example` as unset.
  - Does not merge `.env` contents into `process.env`.
- **`describe('resolveLiveResetCommand')`**:
  - Returns `undefined` when `LIVE_RESET_COMMAND` is unset or blank.
  - Substitutes `{backend}` for both the npm and composer variants.
  - Substitutes `{describeTo}` with `LIVE_SCENARIO_FILE`.
- **`describe('resolveBackendDemoCommand')`**:
  - Returns `undefined` when unset or blank.
  - Returns argv arrays with `{backend}` substituted.
  - Never returns empty arguments, even when the input has extra whitespace.
- **`describe('resolveBackendDemoShardLimit')`**:
  - Returns `undefined` when unset or blank.
  - Parses positive integers.
  - Treats non-numeric, zero, negative and fractional values as unset.

## Relationships
- Tests `scripts/pairing/paired-backend-path.ts`. It imports `DEFAULT_BACKEND_PATH`, `LIVE_SCENARIO_FILE`, `resolveBackendPath`, `resolveLiveResetCommand`, `resolveBackendDemoCommand` and `resolveBackendDemoShardLimit`.
- `tests/cross-cutting/route-name-coupling.spec.ts` is a graph neighbor. This file does not reference it directly.

## Notes
- Every case runs in a throwaway cwd so the checkout's own `.env`, which sets `BACKEND_PATH` in this worktree, cannot leak into the default-path cases.
- `LIVE_RESET_COMMAND` and `BACKEND_DEMO_COMMAND` have no fallback. When unset, the step is skipped instead of being run against an unchosen backend.
- The demo command is returned as argv rather than a string because the backend is spawned without a shell. A shell would swallow the signal that stops it.
- The `.env` precedence is shell, then `.env`, then the sibling default. The `??` operator is deliberately not used for this, because `''` would resolve to the repo's own root.
