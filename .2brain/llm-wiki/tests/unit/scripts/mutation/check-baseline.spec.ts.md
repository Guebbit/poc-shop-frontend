---
source: tests/unit/scripts/mutation/check-baseline.spec.ts
generated_at: 2026-12-14T15:05:47.287835+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/mutation/check-baseline.spec.ts

## Purpose
Vitest spec for the mutation `check-baseline` CLI script. It checks what the script does when no baseline file exists: a plain check records nothing, while `--update` records the first baseline. The script is run through its real entry point in a throwaway directory, so the repo is never modified.

## Key elements
- `root`: repo root, resolved four levels up from `__dirname`. It is used to locate both the script and the repo's own `tsx` binary.
- `scratch` / `afterEach`: tracks every temp directory created and removes them all after each test.
- `runCheck(...flags)`: the helper that does the setup and the run.
  - It creates a temp directory under the OS tmpdir (prefix `mutation-check-`).
  - It writes a one-file mutation report (`mutation.json` under `reports/mutation/` in the temp directory) containing one `Killed` mutant.
  - It does not write a baseline file.
  - It spawns the script with `tsx` via `spawnSync`, using the temp directory as `cwd`.
  - It returns `{ result, baseline }`, where `baseline` is the path where the baseline file would be.
- Test cases in `describe('check-baseline with no baseline file')`:
  - Plain check: exit status `0` and no baseline file created.
  - `--update`: exit status `0` and the baseline file is created.

## Relationships
No dependency-graph neighbors. The spec runs the `check-baseline` script as a subprocess and does not import it. It depends on the repo's installed `tsx` binary.

## Notes
- The script reads and writes relative to the working directory, so the temp `cwd` is what keeps the tests isolated.
- Because the repo's `tsx` binary is spawned, dependencies must be installed for the test to run.
- Only the no-baseline case is covered. The tests don't check the content of the written baseline or stdout/stderr.
