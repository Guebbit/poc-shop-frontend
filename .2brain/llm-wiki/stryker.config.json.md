---
source: stryker.config.json
generated_at: 2026-12-14T13:34:12.202744+00:00
model: claude-code:claude-sonnet-5-5
---

# stryker.config.json

## Purpose
Configuration for Stryker Mutator, the mutation-testing tool. It runs mutation tests through Vitest against selected source directories, writes HTML and JSON reports, and fails the run when the mutation score drops below a threshold.

## Key elements
- **`$schema`**: points to the schema in `node_modules/@stryker-mutator/core`, which gives editors validation and autocomplete.
- **`packageManager` / `testRunner`**: `npm` and `vitest`.
- **`vitest.configFile`**: uses a dedicated `vitest.config.mutation.ts` instead of the default Vitest config.
- **`reporters`**: `html`, `clear-text`, `progress` and `json`. The HTML and JSON reports are written under the `reports/mutation/` output directory (`index.html` and `mutation.json`).
- **`coverageAnalysis: "perTest"`**: runs only the tests that cover each mutant.
- **`incremental: true`**: reuses results from earlier runs.
- **`mutate`**: mutates `src/i18n`, `src/infrastructure`, `src/ui/dialog.ts`, `src/app`, `src/kernel` and `src/modules/*/**`. It excludes each module's `index.ts` and its `tests/` directory.
- **`ignorePatterns`**: keeps the `reports/`, `dist/`, `dist-e2e/`, `docs/.vitepress/`, `.stryker-tmp*/` and `.claude/` directories out of the sandbox copy.
- **`thresholds`**: `high` 80, `low` 60, `break` 60. A mutation score under 60 fails the run.
- **`timeoutMS` / `dryRunTimeoutMinutes` / `concurrency`**: 20000 ms per mutant, a 20-minute dry run, and 6 parallel workers.

## Relationships
This file has no dependency-graph neighbors. It is read by Stryker directly, and its `mutate` globs target the `src/` tree.

## Notes
- Only part of `src/` is mutated. Other `src/ui` files besides `dialog.ts` are not covered.
- Barrel files (`src/modules/*/index.ts`) and module tests are deliberately excluded from mutation.
- The 60 `break` threshold matches `low`, so any score in the "low" band or below fails CI-style runs.
