---
source: tests/unit/scripts/cli.spec.ts
source_sha256: 73b7af2806ad56a0a2f105e933a882918f77f038a55e2527e5a781feca49626e
context_sha256: 3e329361d3f0c4b5be7e634db3ce9be5efc4b7f8ac1766f4d0dc9107669589aa
generated_at: 2026-12-14T14:57:07.507810+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/cli.spec.ts

## Purpose
Vitest unit tests for the script command-line helpers in `scripts/cli.ts`. They check how switches and values are read from `process.argv`, and that parsing is lenient: unknown flags, positionals, or other valued flags never cause errors.

## Key elements
- `startedWith(...rest)`: test helper that sets `process.argv` to `['node', <placeholder script name>, ...rest]`, simulating a script started with those arguments. The script name is a dummy value, not a real file.
- `afterEach`: restores the original `process.argv` saved at module load.
- `describe('hasFlag')`: covers these cases:
  - true when the switch is present
  - false when it is absent
  - found among positionals and unknown flags
  - a valued flag of another name (`--only=shard-03`) is not mistaken for the switch
- `describe('flagValue')`: covers these cases:
  - reads both `--flag value` and `--flag=value`
  - returns `undefined` when the flag is absent
- `describe('requiredPath')`: covers these cases:
  - resolves a relative value against the given root with `path.resolve`
  - handles the `--flag=value` spelling
  - when the flag is missing, logs `Missing required argument: --out <path>` via `console.error` and calls `process.exit(1)`

## Relationships
- Imports `hasFlag`, `flagValue`, and `requiredPath` from `scripts/cli.ts`, the only module under test.

## Notes
- The missing-flag test mocks `process.exit` to throw an `Error('exit')`, so `requiredPath` can be asserted with `toThrow`. It also spies on `console.error`, and restores both spies manually with `mockRestore()` at the end of the test.
- Tests mutate the global `process.argv`, so the `afterEach` reset is needed to keep them isolated.
