---
source: tests/support/unit/expect-warning.ts
source_sha256: 5aee0836c589b5b1f0289f616dec7149f57b4a1ec9bb6e01aa71ba15f068a76f
context_sha256: c98ac9cd45f0febab604056f271327655c3057c7a407697a78cf7e48dc2df1a1
generated_at: 2026-12-14T14:32:24.395676+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/expect-warning.ts

## Purpose
Makes a `[Vue warn]` fail the test that triggered it, unless the test declared it with `expectWarning`. Vue and Vuetify report misuse as console warnings, which a green run would otherwise hide. The file wraps the console to capture those warnings and checks them against declarations at the end of each test.

## Key elements
- `WarningMatcher` – type: a substring or a `RegExp` that a declared warning is matched against.
- `ConsoleTarget` – type: `Pick<Console, 'warn' | 'error'>`, the two console methods that Vue warnings arrive through.
- `createWarningWatcher(target)` – factory that takes a console-like object, so it can be tested against a fake. It returns three functions:
  - `start()` clears recorded and declared warnings, saves the original `warn` and `error`, and replaces them with wrappers. A wrapper records any call whose first argument is a string starting with `[Vue warn]`, then calls the original so the output still prints.
  - `expect(matcher)` declares an expected warning.
  - `finish()` restores the original console methods and throws an `Error` listing every unexpected warning (one matching no declaration) and every declared warning that never fired.
- `warnings` – the single watcher, created on the real `console`, which `setup.ts` runs around every test.
- `expectWarning(matcher)` – the only function specs normally use. It declares that the running test expects a Vue warning that matches `matcher`.

## Relationships
- `tests/support/unit/setup.ts` starts and finishes the shared `warnings` watcher around every test. The file's header comment says specs reach the watcher only through `expectWarning`.
- `tests/unit/support/expect-warning.spec.ts` tests this file. `createWarningWatcher` takes the console as a parameter so that spec can use a fake.
- `src/modules/notes/tests/provided.spec.ts`, `src/modules/notifications/tests/notifications-bell.spec.ts` and `tests/unit/ui/use-media-query.spec.ts` are graph neighbors, so they presumably use `expectWarning` to declare expected warnings. The file content does not show how.

## Notes
- Only the `[Vue warn]` prefix counts. Other `console.warn`/`console.error` output, such as the app's logger or `[intlify]` messages, is ignored. This keeps error-path specs from failing for doing their job.
- The watcher wraps the console directly because `@vue/reactivity` warns straight to the console, which a `warnHandler` alone would miss.
- Both `warn` and `error` are wrapped, since Vue warns through `warn` and logs a handled error through `error`.
- Only the first console argument is checked, and only if it is a string.
- Declarations are strict. A declared matcher that never fires fails the test, so stale `expectWarning` calls are caught.
- `expectWarning` can be called in the test body or in `beforeEach`.
