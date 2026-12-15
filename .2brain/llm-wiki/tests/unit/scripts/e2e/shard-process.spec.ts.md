---
source: tests/unit/scripts/e2e/shard-process.spec.ts
source_sha256: e7788348312c27fb3ddc85e569afc2af7547a7d5b65ec8a39851295f625cd5b6
context_sha256: c63bfba15a1d86ebf60c2be47135bf28ba8539c013920efe8e177856a596bb01
generated_at: 2026-12-14T15:01:02.823401+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/shard-process.spec.ts

## Purpose
Vitest unit tests for the `runWatched` watchdog in `scripts/e2e/shard-process.ts`. Instead of real Cypress, they spawn stand-in Node processes: one that hangs silently forever, one that keeps printing, and one that exits non-zero. This checks that a quiet process is killed and reported as hung, while a chatty or failing one is not.

## Key elements
- `fakeCypress(code, quietMs)`: helper that calls `runWatched(process.execPath, ['-e', code], { cwd, env, quietMs })`, so `node -e <code>` plays the Cypress role under a given quiet window.
- Test "kills a process that prints nothing...": runs `setInterval(() => {}, 1000)` with a 400 ms quiet window. It expects `hung: true`, `signal: 'SIGKILL'`, and completion in under 10 s. It then passes the result to `judgeShard` (with `quietMinutes: 10, assigned: 1, ran: 0`) and expects `ok: false` with a reason starting with `HUNG`.
- Test "lets a process that keeps printing outlive the quiet window": prints a counter every 100 ms against a 600 ms window. It expects `code: 0`, `signal: null`, `hung: false`, and output containing `8`.
- Test "reports a non-zero exit with its output": writes `boom` to stderr and exits with code 3 under a 5000 ms window. It expects `code: 3`, `hung: false`, and `boom` in `output`.

## Relationships
- `scripts/e2e/shard-process.ts`: provides `runWatched`, the code under test. The tests rely on its result having `code`, `signal`, `hung`, and `output`, and on its options `cwd`, `env`, and `quietMs`.
- `scripts/e2e/shard-verdict.ts`: provides `judgeShard`. Only the first test uses it, to confirm that a hung result (spread together with `quietMinutes`, `assigned` and `ran`) produces a failing verdict whose reason starts with `HUNG`.

## Notes
- The tests use real child processes and real timers, with no fake timers. The quiet windows (400–600 ms) and the 100 ms print interval are tuned against each other, so changing them can make the tests flaky.
- The test names say the stand-in is a "fake Cypress". No Cypress is involved.
