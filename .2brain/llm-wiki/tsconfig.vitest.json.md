---
source: tsconfig.vitest.json
source_sha256: 1b561b12706785b0c730b175338f568b9b52c98f592ac2cd65a3e321cbec255d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:14:40.837903+00:00
model: claude-code:claude-sonnet-5-5
---

# tsconfig.vitest.json

## Purpose
TypeScript project config used to type-check the unit-test side of the codebase (Vitest specs, their support code, and the sources they import). It extends a base app tsconfig and swaps in the ambient types and file set that tests need.

## Key elements
- `extends: ./tsconfig.app.json`: inherits the app's base compiler options.
- `include`: covers generated contracts (`contracts/rest.generated`, plus two generated contract files under `contracts/`), `src/**` (including `.vue`), unit specs (`tests/unit/**/*.ts`, `*.tsx`), module co-located specs (`src/modules/*/tests/**/*.ts`), `tests/support`, `tests/cross-cutting`, `tests/lighthouse`, and `scripts/**/*.ts`.
- `exclude`: `tests/support/e2e/**` and `src/modules/*/tests/e2e/**`, which are Cypress files.
- `compilerOptions.composite: true`, with `tsBuildInfoFile` at `./node_modules/.tmp/tsconfig.vitest.tsbuildinfo`, so it works as a referenced project with an incremental build cache.
- `lib: ["ESNext", "DOM"]` and `types: ["vite/client", "node", "jsdom"]`: the ambient environment for Vitest running under jsdom. Cypress types are not loaded.

## Relationships
None in the dependency graph; this file has no graph neighbors. It is a standalone config that extends a sibling tsconfig and is consumed by TypeScript tooling.

## Notes
- The `exclude` for `src/modules/*/tests/e2e/**` is load-bearing. `include` claims `src/modules/*/tests/**/*.ts` for co-located unit specs, and co-located e2e specs sit in the same folders. Without the exclude, every `cy.*` call would fail the main type-check.
- `scripts/**/*.ts` is listed here because the project is `composite`. A file imported by a project but not included in it triggers TS6307 rather than a resolution error. Per the file's comments, its primary owner is still a separate node tsconfig, which is also the project `vite.config.ts` and the CLI entry points are checked under.
- The file contains `//` comments, so it is JSONC.
