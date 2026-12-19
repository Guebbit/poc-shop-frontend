---
source: tests/unit/scripts/cli.spec.ts
source_sha256: 73b7af2806ad56a0a2f105e933a882918f77f038a55e2527e5a781feca49626e
context_sha256: 3e329361d3f0c4b5be7e634db3ce9be5efc4b7f8ac1766f4d0dc9107669589aa
generated_at: 2026-12-19T12:27:05.921838+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/cli.spec.ts

## Purpose
Vitest unit tests for the script command-line helpers in `scripts/cli.ts`. These helpers read switches and values from `process.argv`. They are deliberately lenient, so a flag the script doesn't know (one npm adds, or a sibling script's) never throws.

## Key elements
- `startedWith(...rest)`: test helper that sets `process.argv` to `['node', <placeholder script name>, ...rest]`, simulating a script started with those arguments.
- `afterEach` hook: restores the original `process.argv` captured at module load.
- `describe('hasFlag')`: covers these cases:
  - A switch that is present returns true.
  - A switch that is absent returns false.
  - A switch is found among positionals and unknown flags.
  - A valued flag of a different name (`--only=shard-03`) is not mistaken for the switch (`force`).
- `describe('flagValue')`: covers these cases:
  - It reads both `--flag value` and `--flag=value`.
  - It returns `undefined` when the flag is absent.
- `describe('requiredPath')`: covers these cases:
  - A relative value is resolved against the given root with `path.resolve`.
  - The `--flag=value` spelling works.
  - A missing flag logs `Missing required argument: --out <path>` via `console.error` and calls `process.exit(1)`.

## Relationships
- Imports `hasFlag`, `flagValue` and `requiredPath` from `scripts/cli.ts`, the only module under test. Flag names are passed without the leading `--`.

## Notes
- The exit test mocks `process.exit` to throw `Error('exit')`, so the call can be asserted with `toThrow`. It also mocks `console.error` and restores both spies manually at the end of the test. If an assertion fails first, the restore lines are skipped.
- The tests change the global `process.argv`, so they rely on the `afterEach` reset to stay isolated.
