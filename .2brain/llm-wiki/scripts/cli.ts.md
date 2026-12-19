---
source: scripts/cli.ts
source_sha256: a9e2e7b4a432de30ccc0bbc5032ddb7e4526a8998ab6acb4cd589c70b86ab46b
context_sha256: 4381b5c0935b3b9e8306473d82f1962e9c286b7bbdd7f20ec6ea124631765656
generated_at: 2026-12-19T10:48:00.717610+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/cli.ts

## Purpose
Shared command-line argument helpers for scripts. It wraps `node:util`'s `parseArgs` so each script doesn't hand-roll `indexOf`/`startsWith` flag parsing. Parsing is deliberately lenient (`strict: false`): unknown flags and positionals are ignored, as with the extra flags `npm run x -- --flag` passes through.

## Key elements
- `flagValue(flag)`: returns the string value of `--flag value` or `--flag=value`. It returns `undefined` if the flag is absent or has no value.
- `hasFlag(flag)`: returns `true` when the bare switch `--flag` was given.
- `requiredPath(flag, root)`: reads a string flag and returns it as an absolute path, resolved against `root` with `path.resolve`. If the flag is missing or empty, it prints `Missing required argument: --<flag> <path>` to stderr and calls `process.exit(1)`.
- `scriptArguments()` (private): returns `process.argv.slice(2)`.

## Relationships
The graph lists these as neighbors, but the file itself imports only `node:path` and `node:util`. The neighbors are presumably its consumers, since this file exposes exactly the flag-reading helpers a script needs:
- The generators in `scripts/contracts/` (`generate-asyncapi-types.ts`, `generate-error-codes.ts`, `generate-operation-modules.ts`, `generate-permission-vocabulary.ts`, `generate-route-table.ts`, `generate-upload-types.ts`) and `generated-file.ts`.
- `scripts/mutation/ci/cli.ts` and `scripts/mutation/run-diff.ts`.
- `tests/unit/scripts/cli.spec.ts` is the unit test for this module.

## Notes
- `process.argv` is read on every call, not at module load. Tests can therefore set `process.argv`, and the result doesn't depend on `parseArgs`' default, which changes shape under `node -e`.
- Each helper declares only the one option it is asked about (as `string` or `boolean`). A flag that is declared this way but never used with the matching helper is not validated.
- `requiredPath` exits the process instead of throwing, and the lint rule `unicorn/no-process-exit` is disabled on that line on purpose. Tests of the missing-flag path need to account for `process.exit`.
