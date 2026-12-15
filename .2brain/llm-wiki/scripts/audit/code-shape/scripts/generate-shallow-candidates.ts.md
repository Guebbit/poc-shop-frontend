---
source: scripts/audit/code-shape/scripts/generate-shallow-candidates.ts
source_sha256: 6864df3653c15bddf82df487fbb38988e6f7f10a6c0aa7fe621179ec64dc3ae0
context_sha256: a3a4d3d5765914fcb5107142d8357165272454da1d94ad0db90eef6a00e25779
generated_at: 2026-12-14T09:26:08.783443+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/code-shape/scripts/generate-shallow-candidates.ts

## Purpose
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
