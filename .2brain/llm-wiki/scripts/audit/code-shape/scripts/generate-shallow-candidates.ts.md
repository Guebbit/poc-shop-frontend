---
source: scripts/audit/code-shape/scripts/generate-shallow-candidates.ts
source_sha256: 6864df3653c15bddf82df487fbb38988e6f7f10a6c0aa7fe621179ec64dc3ae0
context_sha256: 29a86753e6e683908d5d8fee581256efab546f3cd6f96235a7a292ed33dfcc12
generated_at: 2026-12-19T10:45:51.212005+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/code-shape/scripts/generate-shallow-candidates.ts

## Purpose
A `tsx` CLI script that runs the `code-shape` audit's shallow-candidate detection over the repo and writes the result to `<out>/shallow.json`. It builds a single TypeScript program that includes Vue SFC script blocks, then hands it to `findShallowCandidates`. It is run with `npm run audit:shallow -- --out <dir> [path...]`. The default scope is `src scripts tests/support`.

## Key elements
- **`--out` handling**: `--out <dir>` is mandatory. The script throws a usage error if it is missing. Every other argument is treated as a repo-relative scope path.
- **`DEFAULT_SCOPE`**: `['src', 'scripts', 'tests/support']`, used when no scope paths are given.
- **`scriptOf(text, file)`**: turns an SFC into a virtual TypeScript source.
  - Script and script-setup blocks stay on their original lines, and all other lines are blanked, so line numbers are preserved.
  - A trailing `void [...]` lists every identifier found in the template, so a function used only in the template still counts as used.
- **`virtualFiles`**: a map from the absolute path of each SFC with `.ts` appended (the virtual file name) to the virtual source, for every `src/**/*.vue`.
- **`readConfig(name)`**: parses a tsconfig into compiler options and its file list.
- **`app` / `tests`**: parsed `tsconfig.app.json` and `tsconfig.vitest.json`. The Vitest project is included so that uses in unit tests count.
- **Custom compiler host**: overrides `readFile`, `fileExists` and `getSourceFile` to serve the virtual sources. Its `resolveModuleNameLiterals` maps relative `.vue` imports and `@/`-prefixed `.vue` imports (resolved under `src`) to the virtual file. Everything else resolves normally.
- **`program`**: one TypeScript program over the app files, the test files and the virtual SFC files.
- **Output**: calls `findShallowCandidates(program, ROOT, scope)`. It writes `{ scope, ...report }` as JSON, creating the output directory if needed. It then prints a one-line count summary for `smallAndRare`, `passThroughs`, `optionalNeverPassed` and `lazyFiles`.

## Relationships
- Imports `findShallowCandidates` from `./shallow-candidates`. That module holds the counting logic and is kept separate so its unit test can import it without triggering this script's side effects.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is a graph neighbor. This file's content shows no direct interaction with it.

## Notes
- All work runs at module top level, so importing this file runs the audit. This is why the logic lives in `shallow-candidates.ts`.
- The script assumes it is run from the repo root, because `ROOT` is `process.cwd()`.
- Only `.vue` files under `src` are virtualised (`src/**/*.vue`).
- The template-name scan is a regex over identifier-like tokens. It over-approximates uses, because it also picks up plain words in the template.
- Output goes only to the `--out` folder (RULES.md rule 1).
