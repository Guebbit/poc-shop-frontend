---
source: tests/unit/scripts/mutation/check-baseline.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:05:47.287835+00:00
=======
generated_at: 2026-12-19T06:45:38.442477+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/mutation/check-baseline.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest spec for the `scripts/mutation/check-baseline.ts` CLI. It runs the real script through the repo's own `tsx` inside a throwaway temp directory, because the script reads and writes relative to the working directory. Nothing in the repo is touched. It covers what the script does when no baseline file exists, and how `--diff` changes the pass/fail rules.

## Key elements
- `root`: the repo root, resolved from `__dirname`. It is used to locate the repo's `tsx` binary and the script.
- `scratch` and the `afterEach` hook: they track every temp directory created and delete them after each test.
- `runCheck(flags, recorded?, status)`: the test helper.
  - It creates a temp dir containing a mutation report at `reports/mutation/mutation.json` inside that dir. The report has one file entry, `src/a.ts`, with one mutant whose status is `Killed` (the default) or `Survived`.
  - If `recorded` is given, it also writes a `mutation-baseline.json` in the temp dir with those per-file scores.
  - It then spawns the script with the given flags and returns the `spawnSync` result plus the baseline path.
- Test group `check-baseline with no baseline file`:
  - A plain check exits 0 and does not create a baseline file.
  - `--update` exits 0 and creates the baseline file.
- Test group `check-baseline --diff`:
  - A file the baseline hasn't recorded makes a plain check exit 1. With `--diff` the same input exits 0.
  - A file that fell below its baseline still exits 1 under `--diff`. The test uses a recorded score of 100 and a `Survived` mutant.
>>>>>>> core

## Relationships
No dependency-graph neighbors. The spec runs the `check-baseline` script as a subprocess and does not import it. It depends on the repo's installed `tsx` binary.

## Notes
<<<<<<< HEAD
- The script reads and writes relative to the working directory, so the temp `cwd` is what keeps the tests isolated.
- Because the repo's `tsx` binary is spawned, dependencies must be installed for the test to run.
- Only the no-baseline case is covered. The tests don't check the content of the written baseline or stdout/stderr.
=======
- The script is exercised as a black box, through exit status and file existence. Output text is not asserted.
- The tests depend on the repo's `tsx` being installed under the root `node_modules`.
- Each case spawns a new process, so these tests are slower than pure unit tests.
- The report and baseline paths mentioned above exist only inside the per-test temp directories, not in the repo.
>>>>>>> core
