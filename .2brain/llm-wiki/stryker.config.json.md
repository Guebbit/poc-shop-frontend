---
source: stryker.config.json
source_sha256: 538ad04f1d4bb6a2cde2d0945dc6cda3ad25c1a07e90ba5604a57f107f4a2c5a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:59:03.412913+00:00
model: claude-code:claude-sonnet-5-5
---

# stryker.config.json

## Purpose
Configuration for Stryker mutation testing. It runs the project's Vitest suite against mutated copies of selected source files, to check how well the tests catch changes. It also sets report outputs and a score threshold that fails the run when the score is too low.

## Key elements
- **`$schema`**: points to the schema in `node_modules/@stryker-mutator/core`, which gives editors validation and autocomplete.
- **`packageManager` / `testRunner`**: `npm` and `vitest`. The `vitest.configFile` setting names a Vitest config separate from the default one.
- **`reporters`**: `html`, `clear-text`, `progress` and `json`.
  - The HTML report is written under `reports/mutation/` (`htmlReporter.fileName`).
  - The JSON report is written under `reports/mutation/` (`jsonReporter.fileName`).
- **`coverageAnalysis: "perTest"`**: each mutant runs only the tests that cover it.
- **`incremental: true`**: reuses results from earlier runs.
- **`mutate`**: files to mutate:
  - `src/i18n/**`, `src/infrastructure/**`, `src/app/**` and `src/kernel/**`
  - `src/ui/dialog.ts`
  - `src/modules/*/**/*.ts`, excluding each module's `index.ts` and its `tests/**`
- **`ignorePatterns`**: keeps these paths out of Stryker's sandbox copy: `reports/**`, `dist/**`, `dist-e2e/**`, `docs/.vitepress/**`, `.stryker-tmp*/**` and `.claude/**`.
- **`thresholds`**: `high` 80, `low` 60, `break` 60. The run fails if the mutation score drops below 60.
- **Runtime limits**: `timeoutMS` 20000, `dryRunTimeoutMinutes` 20 and `concurrency` 6.

## Relationships
No dependency-graph neighbors. The file only refers to paths by name: a Vitest config for mutation runs, several `src/` directories that are mutated, and a `reports/mutation/` output directory.

## Notes
- Only some of `src/` is mutated. In `src/ui`, only `dialog.ts` is included.
- `break: 60` equals `low`, so any score in the "low" band or below fails the run.
- The 20-minute dry-run timeout allows for a slow initial test run.
