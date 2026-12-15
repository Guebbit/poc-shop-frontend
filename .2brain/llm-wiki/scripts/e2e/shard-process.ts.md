---
source: scripts/e2e/shard-process.ts
source_sha256: 9323052984298832ca19a4bc113c91059c2408be26388b7aab69482d2efa59d3
context_sha256: ec99443a209cdf5b07c159cc838afc1ffe37cad93f61b73708fb19aed2ec5828
generated_at: 2026-12-14T09:38:07.694764+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/shard-process.ts

## Purpose
Runs a single E2E shard's command (e.g. Cypress via `npx`) under a no-progress watchdog. A hung Cypress prints nothing and never exits, which once stalled the gate for over an hour. This file kills the process if it stays silent for too long. The child runs in its own process group, so the kill reaches Cypress and the browser as well as the `npx` wrapper.

## Key elements
- `WatchedResult` (interface): how a process ended. It has `code` (`null` if a signal ended it), `signal`, `hung` (true if the watchdog killed it for silence), and `output` (combined stdout and stderr).
- `runWatched(command, commandArguments, options)`: the only export. It spawns the command detached, with stdin ignored and stdout and stderr piped. Each chunk of output is appended to `output` and resets the last-output timestamp. An interval timer sends `SIGKILL` to the process group and sets `hung = true` once silence exceeds `options.quietMs`. It returns a promise that never rejects.
- `liveGroups`: a module-level set of running group pids.
- `killGroup(pid)`: sends `SIGKILL` to `-pid`, i.e. the whole group. It ignores errors if the group is already gone.
- A `process.on('exit')` handler: kills every group still in `liveGroups`, so the runner's own exit doesn't leave orphans.

## Relationships
- Consumers (`run-shards.ts`, `shard-verdict.ts`) and `tests/unit/scripts/e2e/shard-process.spec.ts` are listed as graph neighbors. This file does not import them, and the file content doesn't show how they use it, so the details here are limited to what is visible in this file.
- `src/infrastructure/utils/logger.ts` is a neighbor, but this file does not import or use it.
- The only import is `spawn` from `node:child_process`.

## Notes
- The watchdog polls every `max(50, min(15000, quietMs / 4))` ms. A hang is therefore detected somewhat after `quietMs`, not exactly at it.
- The watchdog only fires when `pid` is defined.
- A spawn `error` event resolves with `code: 1`, `signal: null`, and the error text appended to `output`.
- On a watchdog kill, the result is reported through the normal `close` event, with `hung: true` and typically `signal: 'SIGKILL'`.
- The group kill uses a negative pid, so it relies on POSIX process-group semantics.
