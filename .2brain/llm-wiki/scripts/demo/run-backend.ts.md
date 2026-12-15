---
source: scripts/demo/run-backend.ts
source_sha256: 1c984ca6e3aaaacfcaf381ec8a2ec4c414e8bac371977e3e0e905de162e990e2
context_sha256: 0be8f9de506f63808753580011a2f825e27a72d4f69113960c90114340585471
generated_at: 2026-12-14T09:33:03.093352+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/demo/run-backend.ts

## Purpose
A thin CLI wrapper (`npm run backend:demo`) that boots the paired backend's demo profile from this repo. It exists so `start-server-and-test` (or a human) has a single command with the backend path already resolved, using the same sibling-checkout resolution as `check-spec-identity`, so both always agree on which API the suite targets.

## Key elements
- **`process.loadEnvFile()`** (top-level, in try/catch): loads `.env` into `process.env` before the command is resolved, because `BACKEND_DEMO_COMMAND` usually lives there. A missing `.env` is ignored (CI passes the variable directly).
- **`boot(argv)`**: the main action.
  - Creates a scratch directory and sets it as `TMPDIR` for the child.
  - Spawns the command with `stdio: 'inherit'` and a customised env (see Notes).
  - Forwards `SIGTERM`/`SIGINT` to the child so the backend can shut down cleanly.
  - On the child's `close`, removes the scratch directory and exits with the child's code (`code ?? 1`).
- **`demoCommand`**: result of `resolveBackendDemoCommand()`. If set, `boot` runs it. If unset, the script logs that nothing is being booted and idles on a 60s `setInterval`.

## Relationships
- `scripts/pairing/paired-backend-path.ts`: `resolveBackendDemoCommand` decides which command boots which backend.
- `scripts/demo/scratch-directory.ts`: `createDemoScratchDirectory` / `removeDemoScratchDirectory` manage the per-run `TMPDIR`. This keeps the backend's in-memory Mongo off the machine's `/tmp`.
- `scripts/e2e/ports.ts`: `backendPort()` supplies the pinned backend port, `webhookSinkPort()` supplies the sink port, and `appOriginEnvironment()` supplies the frontend origin env.
- `scripts/e2e/webhook-sink.ts`: `sinkUrlForPort` builds `NODE_WEBHOOK_DEMO_SINK_URL`, the receiver Cypress hosts beside the backend.
- `scripts/e2e/antibot-backend.ts`: `wantsAntibotBackend` checks for an `--antibot` flag, and `ANTIBOT_BACKEND_ENV` is merged into the child env when it is present.
- `scripts/e2e/run-shards.ts`: not imported. It loads `.env` the same way, forwards the same port variables, and sets `NODE_DEMO` per shard backend. This file mirrors it for the non-sharded case.

## Notes
- **Port is pinned** to `E2E_BACKEND_PORT` via both `NODE_PORT` (Node backend) and `SERVER_PORT` (Laravel `artisan serve`), never an inherited `NODE_PORT`. `start-server-and-test`'s readiness probe is a bare `GET`, so a different backend already on :3000 could answer first and the suite would run against an unseeded backend. The `package.json` `test:e2e:*` scripts point `CYPRESS_apiUrl` and their readiness probes at the same port.
- Other injected env: `NODE_DEMO=true` (kept symmetric with `run-shards.ts`, not read here) and the app-origin variables from `appOriginEnvironment()`. The app origin is on `E2E_APP_PORT`, so OAuth callbacks, emailed links and CORS point at it.
- With `BACKEND_DEMO_COMMAND` unset, the script deliberately idles instead of exiting. `start-server-and-test` treats an exited start command as a dead server and would abort before waiting on a backend that is already running. The wait then either succeeds or times out.
- The `process.exit` in the close handler is deliberate (eslint-disabled): the exit code is the CLI's interface.
