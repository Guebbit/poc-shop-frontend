---
source: tests/unit/infrastructure/utils/logger.spec.ts
source_sha256: ff62e44b8b056195d93a58c141a4f0871c96148c541f49ed05ab4f712780dfe5
context_sha256: 2a4b8df7f33caa848982824cc63f6076fdb403471cffdb2c992a71798564b627
generated_at: 2026-12-14T14:51:04.838393+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/logger.spec.ts

## Purpose
Unit tests for the console logger at `src/infrastructure/utils/logger.ts`. Since the rest of the app routes console output through it, a wrong level or scope comparison could silence an error or leak per-navigation noise into a production console. The tests pin that behaviour.

## Key elements
- `loadLogger(environment)`: calls `vi.resetModules()`, stubs each given env var with `vi.stubEnv`, then dynamically imports `@/infrastructure/utils/logger`. This gives each case a fresh module instance.
- `spies`: `vi.spyOn` mocks (no-op implementations) on `console.debug/info/warn/error`. They are created in `beforeEach` and restored in `afterEach`.
- `describe('scope filtering')` covers these cases:
  - A debug message is emitted only for a scope listed in `VITE_APP_LOG_SCOPES`.
  - An empty list, which is the default, drops every scope.
  - `*` enables all scopes.
  - Spaces and trailing commas in the list are tolerated.
  - Output is prefixed with `[scope]`, e.g. `('[router]', 'navigating')`.
  - `warn` and `error` are never withheld for being out of scope.
- `describe('level filtering')` covers these cases:
  - Messages below `VITE_APP_LOG_LEVEL` are dropped (`warn` and `error` levels are tested).
  - The default level is `debug` when `DEV` is true and `warn` when `DEV` is false.
  - Errors are still reported in production.
  - An unrecognised level such as `'lowd'` falls back to the environment default rather than to silence.

## Relationships
- `tests/cross-cutting/module-map.spec.ts` is the only listed graph neighbour. The graph does not show a direct interaction beyond the two files being part of the same test suite.
- The logger under test is imported through the `@/infrastructure/utils/logger` alias, and the tests use its `logger` export (`debug(scope, …)`, `info(scope, …)`, `warn(…)`, `error(…)`).

## Notes
- The logger reads its configuration once, at import. That is why every case reloads the module, and it is also the behaviour being asserted.
- Every case stubs `VITE_APP_LOG_LEVEL` explicitly, including the default-level cases, by setting it to `''`. Vite loads the developer's own `.env` into `import.meta.env`, so omitting the variable would test whatever that file contains instead of the fallback.
- `loadLogger` casts each value with `as string`, so booleans like `DEV: true` go through `vi.stubEnv`.
- A comment in the tests says Faro ships errors in production, which is why errors must still reach the console there.
