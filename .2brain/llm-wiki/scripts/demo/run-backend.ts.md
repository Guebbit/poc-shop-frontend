---
source: scripts/demo/run-backend.ts
source_sha256: 1c984ca6e3aaaacfcaf381ec8a2ec4c414e8bac371977e3e0e905de162e990e2
context_sha256: 18731c9740b0126d237bf82670540a816511b063d47a338d79cdef34667673cd
generated_at: 2026-12-19T10:49:07.440845+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/demo/run-backend.ts

## Purpose
A thin CLI wrapper, exposed as `npm run backend:demo`, that boots the paired backend's demo profile from the sibling checkout. It gives `start-server-and-test` (or a human) one command with the backend path already resolved. It pins the backend to this repo's e2e port so the readiness probe can't be satisfied by some other backend already running on `:3000`.

## Key elements
- **`process.loadEnvFile()`**: runs at module load, inside a try/catch, to load `.env` into `process.env`. `BACKEND_DEMO_COMMAND` usually lives in `.env`. A missing `.env` is not an error.
- **`boot(argv)`**:
  - Creates a scratch directory and spawns the command with `stdio: 'inherit'`.
  - Sets `TMPDIR` to the scratch directory so the backend's in-memory Mongo doesn't fill the machine's `/tmp`.
  - Merges `appOriginEnvironment()`.
  - Sets `NODE_PORT` and `SERVER_PORT` to `backendPort()`.
  - Sets `NODE_DEMO=true`.
  - Sets `NODE_WEBHOOK_DEMO_SINK_URL` from `sinkUrlForPort(webhookSinkPort())`.
  - Adds `ANTIBOT_BACKEND_ENV` when `--antibot` is passed.
  - Forwards `SIGTERM` and `SIGINT` to the child.
  - On the child's `close`, removes the scratch directory and exits with the child's code (`1` if the code is null).
- **`demoCommand`**: the result of `resolveBackendDemoCommand()`. If it is set, `boot` runs. If not, the script logs that `BACKEND_DEMO_COMMAND` is unset and idles on a no-op `setInterval`.

## Relationships
- `../pairing/paired-backend-path`: `resolveBackendDemoCommand` decides which backend and which command to run. It uses the same sibling-checkout resolution as `check-spec-identity`.
- `./scratch-directory`: `createDemoScratchDirectory` and `removeDemoScratchDirectory` manage the per-run `TMPDIR`.
- `../e2e/ports`: supplies `backendPort`, `webhookSinkPort` and `appOriginEnvironment`.
- `../e2e/webhook-sink`: `sinkUrlForPort` builds the URL of the webhook receiver Cypress hosts next to the backend.
- `../e2e/antibot-backend`: `wantsAntibotBackend` and `ANTIBOT_BACKEND_ENV` switch on the human-challenge provider.

## Notes
- With `BACKEND_DEMO_COMMAND` unset, the script deliberately stays alive and boots nothing. `start-server-and-test` would treat a start command that exits as a dead server. Idling lets the readiness wait either succeed against a backend that is already running or time out with a clear message.
- The port is pinned to `backendPort()` and ignores any inherited `NODE_PORT`. Otherwise a stray backend on `:3000` could answer the probe first, and the suite would run against a live, unseeded backend instead of failing.
- `NODE_PORT` is for the Node backend's `demo` script. `SERVER_PORT` is for Laravel's `artisan serve`.
- Signals are forwarded so the backend can run its `mongod.stop()` and leave nothing in the scratch directory.
- `NODE_DEMO` is set for symmetry with the per-shard backends in `run-shards.ts`. Nothing in this file reads it.
