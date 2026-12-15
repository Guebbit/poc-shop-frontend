---
source: scripts/e2e/write-spec-seconds.ts
source_sha256: 9bf10bfeebc4d38949902cf16e0ec672b81278511f3880b8a9f04332db4d5379
context_sha256: 766cd960406285a473c41862eb0539868bcbdfc470e149ead1a898db94f98441
generated_at: 2026-12-14T09:40:18.653211+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/write-spec-seconds.ts

## Purpose
A CLI script (run via `npm run e2e:spec-seconds -- --mode <jwt|cookie> [<durations.jsonl>]`) that refreshes one session mode's table in the spec-seconds JSON file (`SPEC_SECONDS_FILE`) from an E2E durations report. It records the median seconds per functional spec so the committed weights stay current. The default report is `reports/e2e/durations.jsonl`, or the nightly's `e2e-durations-*-<mode>` artifacts concatenated into one file.

## Key elements
- **Argument parsing**: `parseArgs` reads a required `--mode` option and an optional positional report path.
- **`mode`**: the `--mode` value, validated against `SESSION_MODES`. If it is missing or invalid, the script calls `failScript` and exits with code 1.
- **`REPO_ROOT`**: the repo root, resolved two directories above the script. The spec globs are relative to it.
- **`existing`**: a `Set` of every functional spec currently on disk. It comes from `globSync(FUNCTIONAL_SPEC_GLOBS)`, with paths normalised to posix separators.
- **`medians`**: the result of `medianSpecSeconds(positionals[0], existing)`, the median seconds per existing spec.
- **Write step**: reads the current `SPEC_SECONDS_FILE` if it exists, then writes back `withModeSeconds(current, mode, medians)` as 4-space-indented JSON with a trailing newline.

## Relationships
- `scripts/e2e/cypress-spec-globs.ts`: supplies `FUNCTIONAL_SPEC_GLOBS`, which defines which specs count as existing.
- `scripts/e2e/spec-durations.ts`: supplies `SESSION_MODES`, `SPEC_SECONDS_FILE`, `medianSpecSeconds`, `withModeSeconds`, and the `SessionMode` and `SpecSecondsFile` types. It holds the median and merge logic. This script handles only CLI, globbing and file I/O.
- `scripts/fail-script.ts`: `failScript` reports errors for a bad `--mode` and for an empty result.

## Notes
- Only the chosen mode's table is replaced. The other mode's table is left alone, and the two are never pooled.
- Specs absent from the glob result are dropped, so deleted spec files leave no entry.
- If no durations are found for any existing spec (a missing or empty report), the script calls `failScript` and does not write. This keeps the committed weights from being wiped by `{}`.
- The existing file is parsed with a plain cast to `SpecSecondsFile`, with no validation, on the assumption that it was written by this same writer.
- The result is meant to be committed.
