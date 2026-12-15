---
source: tests/unit/scripts/e2e/ports.spec.ts
source_sha256: 2a21f1b7b5a96e9195ca0696fe9062b117600a6c29ded6e0eea10fcebef9906d
context_sha256: e17ee65f90923e65da3ba8141aa4b6a99824a3c9062119265c58f64f8b866969
generated_at: 2026-12-14T15:00:28.341766+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/ports.spec.ts

## Purpose
Unit tests for `scripts/e2e/ports.ts`, the module that supplies every local e2e port from environment variables. The tests check that, with nothing set, each port falls back to the value CI and the scripts used before the variables existed. They also check that env-set values are honoured and that invalid values are rejected.

## Key elements
- `REPO_ROOT` — the repo root, resolved four levels above the spec file. Used to locate `.env-example`.
- `READERS` — a map from each env variable name to its reader function. It covers `E2E_APP_PORT`, `E2E_BACKEND_PORT`, `E2E_SHARD_BACKEND_PORT_BASE`, `E2E_WEBHOOK_SINK_PORT`, `E2E_SHARD_SINK_PORT_BASE`, `E2E_ANALYTICS_SINK_PORT` and `E2E_LIVE_BACKEND_PORT`.
- `afterEach` — calls `vi.unstubAllEnvs()` so stubbed variables never leak between tests.
- **"with nothing set"** (every variable stubbed to `''`):
  - Parses `.env-example` for lines matching `E2E_*PORT* = <digits>` and asserts each declared value equals what the corresponding reader returns.
  - Asserts `withPorts('http://localhost:{E2E_APP_PORT} {E2E_BACKEND_PORT}')` yields `http://localhost:8085 3100`.
- **"with a port set"**:
  - Each reader returns the stubbed value (`4321`) as a number, read at call time (`it.each` over `READERS`).
  - `withPorts` substitutes every `{E2E_*}` placeholder in a string and leaves unknown ones such as `{OTHER}` untouched.
  - `appOriginEnvironment()` returns `NODE_FRONTEND_URL` and `NODE_CORS_ORIGIN`, both set to `http://localhost:<app port>`.
  - `backendOrigin()` returns `http://localhost:<backend port>`.
  - `appPort()` throws an error naming `E2E_APP_PORT` for `abc`, `0`, `70000` and `80.5`.

## Relationships
- Imports from `scripts/e2e/ports.ts`: `appPort`, `backendPort`, `shardBackendPortBase`, `webhookSinkPort`, `shardSinkPortBase`, `analyticsSinkPort`, `liveBackendPort`, `backendOrigin`, `appOriginEnvironment` and `withPorts`. This is the only module under test.
- Reads the repo-root `.env-example` file directly from disk. That file must declare each port at the same default the code uses.

## Notes
- The `.env-example` test relies on the format `NAME = 1234`, with spaces around `=`. A line in another format is not matched and makes the test fail.
- Defaults are compared against `.env-example` rather than hard-coded. Only the app (8085) and backend (3100) defaults are pinned as literals.
- Invalid values must throw instead of silently falling back to the default, so a typo cannot run on the default port. Only `appPort` is exercised for this.
