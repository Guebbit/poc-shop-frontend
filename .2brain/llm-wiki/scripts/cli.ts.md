---
source: scripts/cli.ts
source_sha256: a9e2e7b4a432de30ccc0bbc5032ddb7e4526a8998ab6acb4cd589c70b86ab46b
context_sha256: 94f7b92ecba9b29168069415003057b0ba34ea2248dc9067085f8a4c6309fd59
generated_at: 2026-12-14T09:29:39.859657+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/cli.ts

## Purpose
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
