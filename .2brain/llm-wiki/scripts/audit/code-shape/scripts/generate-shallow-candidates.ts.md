---
source: scripts/audit/code-shape/scripts/generate-shallow-candidates.ts
source_sha256: 6864df3653c15bddf82df487fbb38988e6f7f10a6c0aa7fe621179ec64dc3ae0
<<<<<<< HEAD
context_sha256: a3a4d3d5765914fcb5107142d8357165272454da1d94ad0db90eef6a00e25779
generated_at: 2026-12-14T09:26:08.783443+00:00
=======
context_sha256: 29a86753e6e683908d5d8fee581256efab546f3cd6f96235a7a292ed33dfcc12
generated_at: 2026-12-19T05:58:39.570024+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/code-shape/scripts/generate-shallow-candidates.ts

## Purpose
<<<<<<< HEAD
A CLI entry script (`npm run audit:shallow -- --out <dir> [path...]`) for the `code-shape` audit. It builds one TypeScript program covering the app, the Vitest project and every Vue SFC's script block, runs `findShallowCandidates` over it, and writes the result to `<out>/shallow.json`. It is kept separate from `shallow-candidates.ts` so that file's unit test can import the counting logic without triggering this script's side effects.

## Key elements
- `ROOT`: `process.cwd()`. The script assumes it is run from the repo root.
- `DEFAULT_SCOPE`: `['src', 'scripts', 'tests/support']`, used when no path arguments are given.
- `--out` handling: `outDirectory` is read from `--out <dir>`. If it is missing, the script throws a usage error. `scopeArguments` is the remaining argv with `--out` and its value removed.
- `OUTPUT`: `<out>/shallow.json`, resolved against `ROOT`.
- `scriptOf(text, file)`: turns an SFC into a virtual TypeScript source.
  - Script and script-setup blocks stay on their original line numbers, and every other line is blanked.
  - A trailing `void [...]` lists every identifier found in the template, so a name used only in the template still counts as a use.
- `virtualFiles`: a map from each SFC's absolute path plus a `.ts` suffix (a virtual source name, not a real file on disk) to the `scriptOf` output, built for every `src/**/*.vue`.
- `readConfig(name)`: parses a tsconfig into a `ParsedCommandLine`. It is used for `tsconfig.app.json` (`app`) and `tsconfig.vitest.json` (`tests`).
- Custom compiler `host`:
  - `readFile`, `fileExists` and `getSourceFile` are overridden to serve the virtual SFC sources.
  - `resolveModuleNameLiterals` maps relative `.vue` imports and `@/`-prefixed `.vue` imports to the matching virtual source. The `@/` prefix resolves under `src/`. All other imports use normal resolution.
- `program`: `ts.createProgram` over the union of the app files, the test files and the virtual files, using the app's compiler options.
- Output: `{ scope, ...report }` is written as pretty-printed JSON, and a one-line summary is logged.

## Relationships
- Imports `findShallowCandidates` from `./shallow-candidates`, which does the actual analysis. It receives `(program, ROOT, scope)` and returns the lists `smallAndRare`, `passThroughs`, `optionalNeverPassed` and `lazyFiles`.
- Depends on `typescript` and `vue/compiler-sfc`. The latter is used to parse SFCs.

## Notes
- The script runs at module load and has no exports, so it must not be imported from tests.
- Only `src/**/*.vue` files are virtualized, whatever scope is passed.
- Template identifiers are extracted with a regex, not a template parse. This over-approximates uses, which is intentional: any mention counts.
- Output goes only to the `--out` folder (audit rules 1 and 4 in `scripts/audit/RULES.md`).
=======
Executable `tsx` script (`npm run audit:shallow -- --out <dir> [path...]`) that runs the `code-shape` audit's shallow-candidate analysis and writes the result to `<out>/shallow.json`. It builds one TypeScript program covering the app, the Vitest project, and every `.vue` file's script block, then hands it to `findShallowCandidates`. It is kept apart from `shallow-candidates.ts` so that file's unit test can import the counting logic without running this script.

## Key elements
- **`ROOT`** – `process.cwd()`. The audit must run from the repo root.
- **`DEFAULT_SCOPE`** – `src`, `scripts`, `tests/support`. Used when no path arguments are given.
- **`--out` handling** – `--out <dir>` is required. The script throws a usage error without it. All other arguments are treated as repo-relative scope prefixes.
- **`scriptOf(text, file)`** – Turns an SFC into a virtual TypeScript source:
  - Script and script-setup blocks stay on their original line numbers, and every other line is blanked.
  - A trailing `void [...]` lists every identifier found in the template, so a name used only in the template still counts as one use.
- **`virtualFiles`** – Map from each SFC's absolute path with `.ts` appended (a virtual source file name) to the `scriptOf` output, built from `src/**/*.vue`.
- **`readConfig(name)`** – Parses a tsconfig. Two are loaded: `tsconfig.app.json` (`app`) and `tsconfig.vitest.json` (`tests`).
- **Custom compiler host** – Overrides `readFile`, `fileExists`, `getSourceFile` and `resolveModuleNameLiterals`. These serve the virtual sources and resolve relative and `@/`-prefixed `.vue` imports to the matching virtual source. Everything else resolves normally.
- **`program`** – `ts.createProgram` over the app files, the test files and the virtual SFC files, using the app's compiler options.
- **Output** – Writes `{ scope, ...report }` as pretty JSON to `<out>/shallow.json`, creating the directory if needed. It logs the counts of `smallAndRare`, `passThroughs`, `optionalNeverPassed` and `lazyFiles`.

## Relationships
- Imports `findShallowCandidates` from `./shallow-candidates` and passes it the program, `ROOT` and the scope. That module holds the actual analysis.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is a graph neighbor. The file content shows no direct interaction with it.

## Notes
- It runs at import time, with top-level side effects: argument parsing, program construction and a file write. Import `shallow-candidates.ts` instead when you need the logic.
- The script writes only under the `--out` folder, per the comments citing `scripts/audit/RULES.md` rules 1 and 4.
- Only `.vue` files under `src` are virtualized (`src/**/*.vue`), whatever the scope arguments say.
- Template identifier detection is a regex over the raw template text. It is approximate and over-counts, because any word-like token counts as a use.
>>>>>>> core
