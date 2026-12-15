---
source: scripts/demo/scratch-directory.ts
source_sha256: fbbba1643c6937a7f30fa99666e105463916f5c08e0bde26504452648099c77b
context_sha256: 393eb650cdaf6a5d31295ad7af2e60c8ee27696231381010f3b8350a69cca084
generated_at: 2026-12-14T09:33:15.350019+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/demo/scratch-directory.ts

## Purpose
Provides a disk-backed per-run scratch directory to use as `TMPDIR` for demo backends this repo spawns. `mongodb-memory-server` writes data under `os.tmpdir()` (often a small RAM-backed tmpfs) and only cleans up on a graceful `stop()`, so killed backends leak ~200 MB each and eventually fill `/tmp`. This file moves that data to the user's cache directory and sweeps leftovers from dead runs.

## Key elements
- `CACHE_ROOT` (private) — the `boilerplate-vue-frontend-demo` folder inside the user's home `.cache` directory; the parent of all scratch directories. Short on purpose.
- `isProcessAlive(pid)` (private) — probes with `process.kill(pid, 0)`. `EPERM` counts as alive (a recycled pid owned by someone else), so a live backend's scratch is never deleted.
- `sweepAbandonedScratchDirectories()` (private) — lists `CACHE_ROOT`, and for each entry named as a positive integer pid that is not alive, removes it. Entries not named after a pid are ignored. A missing root is silently fine.
- `createDemoScratchDirectory()` (exported) — sweeps abandoned directories, then creates and returns `CACHE_ROOT/<process.pid>` (recursive mkdir). The returned path is meant to be passed as `TMPDIR` to the spawned backend.
- `removeDemoScratchDirectory(directory)` (exported) — best-effort, synchronous `rmSync` (recursive, force) that swallows errors. Synchronous because it runs from `process.on('exit')`.

## Relationships
- Consumed by `scripts/demo/run-backend.ts` and `scripts/e2e/run-shards.ts`, the places that spawn demo backends, which use the exported create/remove functions.
- Covered by `tests/unit/scripts/demo/scratch-directory.spec.ts`.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` is linked in the dependency graph, but nothing in this file shows a direct interaction with it.

## Notes
- The path must stay short: `TMPDIR` is also where `tsx` opens its IPC socket, and Unix socket paths are capped at 108 bytes. A deeper root (for example, one nested inside a `node_modules` cache folder) caused `listen EINVAL`.
- Cleanup relies on the creating process's own exit handling; `SIGKILL` can't be handled, so the sweep on the next `createDemoScratchDirectory()` call is what bounds leaked space.
- Directory names are the creator's pid, so the sweep's liveness check depends on pid naming. Don't put other content in `CACHE_ROOT` named as a number.
