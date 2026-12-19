---
source: scripts/e2e/shard-process.ts
source_sha256: 9323052984298832ca19a4bc113c91059c2408be26388b7aab69482d2efa59d3
context_sha256: f960db014783e87591741bb4f793cb1343bb55ec2ab9b9f8533787c294301692
generated_at: 2026-12-19T10:52:09.677146+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/shard-process.ts

## Purpose
Runs a single E2E shard's command as a child process under a no-progress watchdog. It exists because a hung Cypress prints nothing and never exits, which once stalled the gate for over an hour. The child runs in its own process group, so killing it also reaches Cypress and the browser, not just the `npx` wrapper.

## Key elements
- `WatchedResult` (interface): how the process ended.
  - `code`: exit code, or `null` if a signal ended it.
  - `signal`: the ending signal, if any.
  - `hung`: whether the watchdog killed it for silence.
  - `output`: combined stdout and stderr.
- `runWatched(command, commandArguments, options)`: spawns the command with `stdio: ['ignore', 'pipe', 'pipe']` and `detached: true`. `options` takes `cwd`, `env` and `quietMs` (the longest allowed silence). It returns a `Promise<WatchedResult>` that never rejects.
  - Any stdout or stderr chunk is appended to `output` and resets the last-output timestamp.
  - An interval checks for silence longer than `quietMs`. If found, it sets `hung = true` and SIGKILLs the whole group.
  - On `error`, it resolves with `code: 1`, `signal: null`, and the error string appended to `output`.
  - On `close`, it resolves with the real `code` and `signal`.
- `killGroup(pid)` (internal): sends `SIGKILL` to `-pid`, which targets the whole group. It ignores errors if the group is already gone.
- `liveGroups` (internal): the set of group leader pids still running. A `process.on('exit')` handler kills every remaining group when the runner itself exits.

## Relationships
- `scripts/e2e/run-shards.ts` is the runner that uses this module to run shards. This file's exit hook is what cleans up shard processes when that runner exits.
- `tests/unit/scripts/e2e/shard-process.spec.ts` is the unit test for this module.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file doesn't import or use it.

## Notes
- The watchdog check interval is `quietMs / 4`, clamped to between 50 ms and 15 000 ms.
- The kill is always `SIGKILL`, with no graceful shutdown attempt.
- If `pid` is undefined, the process isn't tracked and the watchdog never kills it.
- `hung` stays `true` in the result even when the process then closes normally. Check `hung` rather than only `code` or `signal` to detect a watchdog kill.
- Group kills use a negative pid, which relies on POSIX process-group semantics.
