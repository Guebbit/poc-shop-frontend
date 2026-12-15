---
source: vitest.config.mutation.ts
source_sha256: 6becf3d6c436a3a767657ac5c79e07e550de232b9d48ff72d862d5f95c567f2e
context_sha256: 10a7de20b01d94790a4b67fab54e940e5bb4e7790210d3953d66cac24fe097d0
generated_at: 2026-12-14T15:15:02.060420+00:00
model: claude-code:claude-sonnet-5-5
---

# vitest.config.mutation.ts

## Purpose

Vitest config used only by Stryker (`npm run test:mutation`). It is the base `vitest.config.ts` with `test.root` removed and a few test-pool and exclusion overrides. Stryker runs vitest inside a copy of the project at `.stryker-tmp/sandbox-*`, where the base config's `root` would resolve to the sandbox directory. Vitest then tries to load that directory as a module, and the dry run fails with `ERR_LOAD_URL`.

## Key elements

- `mutationConfig` (default export): the result of `mergeConfig(baseConfig, defineConfig({...}))`, which Stryker's Vitest runner reads.
- `delete mutationConfig.test?.root`: runs after the merge. Vitest then falls back to the current working directory, which is the sandbox.
- `maxWorkers: 1` and `fileParallelism: false`: run one worker per vitest instance, so Stryker's own `concurrency` is the only source of parallelism.
- `exclude`: spreads `configDefaults.exclude`, then adds `**/dist/**`, `**/.stryker-tmp/**` and `reports/**`. It also lists specs that cannot pass against Stryker's instrumented sandbox sources:
  - `tests/cross-cutting/mutation-safe-imports.spec.ts`
  - `tests/cross-cutting/a11y-coverage.spec.ts`
  - `tests/cross-cutting/entry-chunk-budget.spec.ts`
  - `tests/unit/scripts/eslint/comment-links.spec.ts`
  - `tests/cross-cutting/route-name-coupling.spec.ts`
  - `tests/cross-cutting/module-file-shapes.spec.ts`

## Relationships

- Imports the default export of `vitest.config.ts` as `baseConfig` and merges its overrides on top. Test setup belongs in that file, so the mutation run and the normal run stay the same run.
- `tsconfig.node.json` is a graph neighbor. The file itself shows no direct interaction with it.

## Notes

- Use `delete` rather than `root: undefined`. `mergeConfig` skips `undefined` override values, so the base `root` would survive and the change would do nothing.
- Each excluded spec has a stated reason:
  - Text-scanning specs read source files as text. In the sandbox those files are instrumented output, so the specs give false failures.
  - `entry-chunk-budget.spec.ts` busts its byte budget because the sources carry mutation switches.
  - `comment-links.spec.ts` resolves a path against the repo, and the sandbox is not the repo.
  - Per the comments, none of these specs kill mutants. `route-name-coupling.spec.ts` is the exception: the run loses it as a killer of route-name mutants.
- The single-worker setting avoids multiplied process pools. Each Stryker test runner is a full vitest, so per-core pools would multiply (about 90 forks for three runners on a 32-core machine). `coverageAnalysis: "perTest"` leaves nothing for a pool to parallelise within a file.
- Keep this file a thin override.
