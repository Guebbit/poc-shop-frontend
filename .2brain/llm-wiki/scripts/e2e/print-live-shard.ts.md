---
source: scripts/e2e/print-live-shard.ts
source_sha256: 7a3509d86291490eb8bfaa58387dc1a0a1ed93ebe95eea5e0683db5792d35bc1
context_sha256: bd0795056faa044434d8a2315154767f4ec91478a346b6d7e426b98bde05b557
generated_at: 2026-12-14T09:37:20.871041+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/print-live-shard.ts

## Purpose
A CLI script (run with `tsx`) that prints one nightly live E2E slice as a comma-separated `--spec` value. The `e2e-live.yml` matrix feeds its output to `npm run test:e2e:live`. It also supports an `antibot` run, and an `all <count>` mode that prints every slice from a single read of the durations data.

## Key elements
- **CLI arguments**: `<index> <total>` (e.g. `2 4` is the second of four slices), `antibot`, or `all <total>`.
- **`REPO_ROOT`**: the repo root, two directories above the script. Globs are resolved relative to it.
- **Antibot branch**: globs `ANTIBOT_SPEC_GLOBS`, normalizes paths to posix form, sorts them, prints them comma-joined, and exits. This matrix entry's backend boots with the human-challenge provider on. It runs all antibot specs in one job and does no slicing.
- **Functional branch**: globs `FUNCTIONAL_SPEC_GLOBS`, then calls `resolveSpecSeconds(files)` to get durations and a list of `unmeasured` specs.
  - If `all`, it calls `liveShardSlices(files, durations, total)`. Otherwise it calls `liveShardFiles(files, durations, index, total)` for the one slice.
  - It prints one comma-joined line per slice.

## Relationships
- `cypress-spec-globs.ts`: supplies `ANTIBOT_SPEC_GLOBS` and `FUNCTIONAL_SPEC_GLOBS`.
- `live-shard.ts`: supplies `liveShardFiles` (one slice) and `liveShardSlices` (all slices). The single-slice function also rejects an out-of-range index, per the script's comments.
- `spec-durations.ts`: supplies `resolveSpecSeconds`, which returns per-spec seconds. Its fallback order, per the script's comment: recorded seconds, then committed medians, then the table's guess by basename. A spec found in none of these is weighed at the mean.

## Notes
- **stdout is the value.** Warnings go to stderr, for example the count of specs "weighed at the mean".
- **Empty selections are fatal.** An empty antibot list or an empty slice prints an error and exits with code 2. An empty `--spec ""` would make Cypress run the whole suite, in the antibot case against the wrong backend.
- **`all` mode** is meant for callers that want several slices. Using one durations snapshot means a durations file appended to by another run cannot make slices disagree.
- With `all`, the `index` variable is set to 1 but is not used for slicing.
- The script runs top to bottom at import time and calls `process.exit`, so it is not importable as a module.
- `Number(...)` is applied to the arguments with no validation visible in this file.
