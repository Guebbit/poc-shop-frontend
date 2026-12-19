---
source: tests/unit/scripts/mutation/check-baseline.spec.ts
generated_at: 2026-12-19T12:30:04.705793+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/mutation/check-baseline.spec.ts

## Purpose
Vitest spec for the mutation `check-baseline` CLI script. It runs the real script through the repo's `tsx` in a throwaway temp directory, so the script's relative reads and writes never touch the repo. It covers what happens when no baseline file exists, and how the `--diff` flag differs from a plain check.

## Key elements
- `root`: the repo root, resolved from `__dirname`. It locates both the script and the repo's `tsx` binary.
- `scratch` / `afterEach`: tracks the temp directories and deletes them after each test.
- `runCheck(flags, recorded?, status)`: the test helper.
  - It creates a temp dir containing a mutation report at `reports/mutation/mutation.json`. The report has one file entry with one mutant whose status is `Killed` (the default) or `Survived`.
  - If `recorded` is given, it also writes a baseline file named `mutation-baseline.json` with those per-file scores.
  - It runs the script with `spawnSync` using the temp dir as `cwd`.
  - It returns the spawn `result` and the baseline file path.
- Test groups:
  - **No baseline file**
    - A plain check exits 0 and does not create a baseline.
    - `--update` exits 0 and creates the baseline file.
  - **`--diff`**
    - A file missing from the baseline makes a plain check exit 1. With `--diff` it exits 0.
    - A file that fell below its baseline (recorded score 100, `Survived` mutant) still fails with `--diff` and exits 1.

## Relationships
No graph neighbors. The spec runs the script as a subprocess, not by import.

## Notes
- The test is black-box. It asserts only on exit codes and on whether the baseline file exists.
- Each case spawns a process, so it is slower than a unit test that imports the script.
- The report path and baseline filename are cwd-relative names the script expects. They exist only inside the temp directories the fixtures create. The fixtures depend on them.
