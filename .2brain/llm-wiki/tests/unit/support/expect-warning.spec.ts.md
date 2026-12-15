---
source: tests/unit/support/expect-warning.spec.ts
source_sha256: 5f2fd7e056338f5d1d16d6985a10cb3768a0366432ca29bf06483bb343aa72bb
context_sha256: 4a4977a671f3780cddee406dfefea1ce51c8cfd1be13027d93a711e09b0c2de9
generated_at: 2026-12-14T15:07:22.054975+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/support/expect-warning.spec.ts

## Purpose
Unit tests for the warning watcher in `tests/support/unit/expect-warning.ts`, which fails a test when an undeclared `[Vue warn]` is logged. Each case drives a watcher against a fake console rather than the real one (which the setup file already watches), so any failure is the watcher's own and not a leak from the test harness.

## Key elements
- `watched()`: helper that builds a fake console with `warn`/`error` spies, wraps it with `createWarningWatcher`, calls `start()`, and returns `{ target, original, watcher }`.
- `describe('createWarningWatcher')` cases verify that the watcher:
  - throws `Unexpected Vue warning: <message>` on an undeclared `[Vue warn]`;
  - catches Vue warnings sent through `console.error` as well as `console.warn`;
  - ignores messages without the Vue prefix (`[intlify]`, plain errors, non-string values);
  - accepts declared warnings, matched by substring or by regular-expression pattern;
  - throws `Declared Vue warning never fired: <pattern>` for a declaration that never fired;
  - still forwards calls to the original console method;
  - restores the original `warn`/`error` on `finish()`;
  - resets its state on `start()`, so a previous test's warning is not carried over.
- `describe('expectWarning')`: declares a warning on the watcher the setup file runs, then emits it through the real `console.warn`, so the setup file's `afterEach` must accept it.

## Relationships
- Imports `createWarningWatcher` and `expectWarning` from `tests/support/unit/expect-warning.ts`, the only module under test.
- The `expectWarning` case depends on the global setup file's watcher, which is wired to the real console.

## Notes
- The last test deliberately calls the real `console.warn`, with an `eslint-disable no-console` comment. It has no assertion of its own after that call, because the setup file's `afterEach` does the checking.
