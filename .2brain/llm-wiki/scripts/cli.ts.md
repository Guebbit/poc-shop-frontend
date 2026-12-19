---
source: scripts/cli.ts
source_sha256: a9e2e7b4a432de30ccc0bbc5032ddb7e4526a8998ab6acb4cd589c70b86ab46b
<<<<<<< HEAD
context_sha256: 94f7b92ecba9b29168069415003057b0ba34ea2248dc9067085f8a4c6309fd59
generated_at: 2026-12-14T09:29:39.859657+00:00
=======
context_sha256: 4381b5c0935b3b9e8306473d82f1962e9c286b7bbdd7f20ec6ea124631765656
generated_at: 2026-12-19T06:00:37.536447+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/cli.ts

## Purpose
<<<<<<< HEAD
Small shared helper for reading a script's command line (`--flag value` and `--flag=value`) using `node:util`'s `parseArgs`, instead of each script hand-rolling `indexOf`/`startsWith` parsing. It is deliberately lenient (`strict: false`): unknown flags and positionals are ignored, which matches how `npm run x -- --flag` passes through flags npm itself adds.

## Key elements
- `flagValue(flag)`: returns the string value of `--flag`, or `undefined` if the flag is absent or has no value. The flag name is given without dashes.
- `hasFlag(flag)`: returns `true` when the bare switch `--flag` was given, otherwise `false`.
- `requiredPath(flag, root)`: reads the flag via `flagValue` and resolves it against `root` with `path.resolve`. If the flag is missing, it prints `Missing required argument: --<flag> <path>` to stderr and calls `process.exit(1)`.
- `scriptArguments()` (private): returns `process.argv.slice(2)`.

## Relationships
- The `scripts/contracts/generate-*.ts` scripts (asyncapi types, error codes, operation modules, permission vocabulary, route table, upload types) and `generated-file.ts` are neighbors in the dependency graph. They are script entry points and helpers that read their command-line arguments. Only the neighbors' graph relationship is visible here, not which functions each one calls.
- `tests/unit/scripts/cli.spec.ts` is the unit test for this module.

## Notes
- Arguments are read at call time, not at import, so tests can set `process.argv` before calling. The file's comment says `parseArgs`' own default also changes shape under `node -e`.
- Each call to `flagValue`/`hasFlag` re-parses the arguments, declaring only the one requested option.
- `requiredPath` exits the process rather than throwing, so it cannot be caught by a caller. The `eslint-disable` comment explains this as intentional: a usage error ends the script with status 1.
=======
Shared command-line argument helpers for scripts. It wraps `node:util`'s `parseArgs` so scripts read `--flag value` and `--flag=value` consistently, instead of each hand-rolling `indexOf`/`startsWith` parsing. Parsing is deliberately lenient (`strict: false`), so unknown flags and positionals are ignored. This matches how `npm run x -- --flag` already passes along flags that npm itself adds.

## Key elements
- `flagValue(flag)` returns the string value of `--flag`, or `undefined` if the flag is absent or has no value. The flag name is given without its dashes.
- `hasFlag(flag)` returns `true` when the bare switch `--flag` was given, otherwise `false`.
- `requiredPath(flag, root)` reads a required path flag and returns it as an absolute path, resolved against `root` with `path.resolve`. If the flag is missing or empty, it prints `Missing required argument: --<flag> <path>` to stderr and calls `process.exit(1)`.
- `scriptArguments()` is a private helper that returns `process.argv.slice(2)`.

## Relationships
The neighbor files are the scripts that import this module for their argument handling:
- `scripts/contracts/generate-asyncapi-types.ts`, `generate-error-codes.ts`, `generate-operation-modules.ts`, `generate-permission-vocabulary.ts`, `generate-route-table.ts`, `generate-upload-types.ts` and `generated-file.ts`, under `scripts/contracts/`.
- `scripts/mutation/ci/cli.ts` and `scripts/mutation/run-diff.ts`.
- `tests/unit/scripts/cli.spec.ts` is the unit test for this module.

## Notes
- `process.argv` is read on each call, not at module load. Tests can therefore set `process.argv` before calling a helper. The code comment also says `parseArgs`' own default changes shape under `node -e`.
- Each call to `flagValue` or `hasFlag` re-parses the arguments and declares only the one flag it was asked about.
- `requiredPath` terminates the process on a missing flag instead of throwing, so a caller cannot catch that failure. The ESLint `unicorn/no-process-exit` rule is disabled on that line for this reason.
>>>>>>> core
