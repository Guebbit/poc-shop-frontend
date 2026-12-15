---
source: tests/unit/scripts/demo/scratch-directory.spec.ts
source_sha256: 47d3d387ce1f81d479179903620e98e6d5899cac685eec5c84cd97087bee4f1f
context_sha256: 26e10b90487f1cc2ff4f3a960e3ed20fd479026a95b8fead127befd084b76480
generated_at: 2026-12-14T14:57:58.464810+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/demo/scratch-directory.spec.ts

## Purpose
Vitest unit tests for `scripts/demo/scratch-directory.ts`, which provides the scratch directory a spawned demo backend writes its Mongo data under. The tests pin four properties: the directory exists on disk and is not under `os.tmpdir()` (the tmpfs the module exists to keep clear), is short enough for the Unix socket `tsx` opens beneath it, is removed along with anything a killed mongod left inside, and creating one reclaims directories left by runs that were killed before cleaning up.

## Key elements
- `deadPid()` — helper that spawns a trivial `node -e ''` child via `spawnSync` and returns its pid as a string. Because `spawnSync` waits for the child, the pid is released and no longer answers signal 0, so it serves as a "certainly dead" pid.
- Test "creates a short, per-process directory…" — checks the directory exists, starts with the `.cache` directory under the user's home directory (`os.homedir()`), does not start with `os.tmpdir()`, has a path length under 70 (socket paths are capped at 108 bytes), and its basename is `process.pid`.
- Test "removes the directory with whatever a killed mongod left in it" — plants `mongo-mem-abc123/WiredTiger.lock` inside, then asserts removal deletes the whole directory.
- Test "tolerates a directory that is already gone" — `removeDemoScratchDirectory` on a nonexistent path must not throw.
- Test "sweeps the scratch of a run that is no longer running, and keeps a live one" — creates a dead-pid sibling directory (with mongod-style contents) and a non-pid-named sibling (`not-a-pid`), then calls `createDemoScratchDirectory()` again. Expects it to return the same own directory, delete the dead-pid directory, and keep both its own directory and the foreign one.

## Relationships
Imports `createDemoScratchDirectory` and `removeDemoScratchDirectory` from `scripts/demo/scratch-directory.ts`, the only module under test. The tests exercise the real filesystem and process APIs rather than mocks.

## Notes
- The sweep is triggered by creating a directory; there is no separate sweep API in the test.
- Directories whose names are not pids are deliberately left alone, so the sweep test removes `foreign` itself in its `finally` block.
- Tests clean up in `try/finally`. The "per-process" test relies on the directory name being `process.pid`, so calling create twice in one process returns the same path.
