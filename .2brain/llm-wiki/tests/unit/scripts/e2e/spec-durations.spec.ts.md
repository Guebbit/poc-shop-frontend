---
source: tests/unit/scripts/e2e/spec-durations.spec.ts
source_sha256: 71b89ba9cfac2a2976886973619bf3623cafaa7bf43c77517c04bca82cf05211
context_sha256: 51a50ebb0e19d3c94afb423f0f36d8320f00250f486deebbde2955340375eee3
generated_at: 2026-12-14T15:01:31.621142+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/spec-durations.spec.ts

## Purpose
Vitest unit tests for `scripts/e2e/spec-durations.ts`, which supplies per-spec-file duration weights to the E2E shard balancer (instead of a single number shared by basename). Tests run against temp paths, never the real `reports/` directory, and also check the committed weights file and the `write-spec-seconds.ts` entry point.

## Key elements
- **`reportFile()` / `scratch` / `afterEach`**: create a report path in a fresh temp directory, track the directory, and clean up after each case (also calls `vi.unstubAllEnvs()`).
- **`keyedFile()`**: writes a weights file with different values for `jwt` and `cookie` for the same spec.
- **`readSpecDurations` tests**: empty for a missing report. Results are keyed by full spec path, so same-basename specs stay distinct. The latest recording wins. Unparseable lines are skipped.
- **`medianSpecSeconds` tests**: median across runs, so one slow run doesn't shift a spec. An optional `only` set filters specs.
- **`resolveSpecSeconds` tests**: a 0 s measurement counts as unmeasured. Precedence is local recordings, then committed medians, then the shard balancer's `SECONDS` table by basename. Anything left over is returned in `unmeasured`.
- **`currentSessionMode` test**: defaults to `jwt`, and returns `cookie` only when `E2E_SESSION_MODE` is `cookie`.
- **Per-mode weights tests**: `readCommittedSpecSeconds(mode, file)` reads only the requested mode. With no mode it uses `E2E_SESSION_MODE`. A missing file gives `{}`. `withModeSeconds` replaces one mode and leaves the other alone, starting the other mode empty if there was no file.
- **Committed weights file tests**: the file at `SPEC_SECONDS_FILE` is checked. For each `SESSION_MODES` entry, every spec named must still exist under `FUNCTIONAL_SPEC_GLOBS`, with a non-empty canary check. The file's top-level keys must equal `SESSION_MODES`.
- **`write-spec-seconds.ts` entry-point test**: spawns it through the repo's local `tsx` binary with no `--mode`. It expects exit status 1, stderr containing `--mode must be one of`, and the committed file left unchanged.

## Relationships
- `scripts/e2e/spec-durations.ts`: the module under test (`SESSION_MODES`, `SPEC_SECONDS_FILE`, `currentSessionMode`, `medianSpecSeconds`, `readCommittedSpecSeconds`, `readSpecDurations`, `recordSpecDuration`, `resolveSpecSeconds`, `withModeSeconds`, `SpecSecondsFile`).
- `scripts/e2e/shard-balancer.ts`: supplies the `SECONDS` basename table, which is the last-resort fallback expected in `resolveSpecSeconds`.
- `scripts/e2e/cypress-spec-globs.ts`: supplies `FUNCTIONAL_SPEC_GLOBS`, used to check that the committed weights only name existing specs.

## Notes
- The committed-file tests read the real `SPEC_SECONDS_FILE`, so they fail when a spec is deleted or renamed without the weights file being refreshed.
- The entry-point test depends on a local `tsx` install and on `scripts/e2e/write-spec-seconds.ts`, which is not imported directly.
