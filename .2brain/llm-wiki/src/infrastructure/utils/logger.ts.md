---
source: src/infrastructure/utils/logger.ts
generated_at: 2026-12-14T10:03:30.609842+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/logger.ts

## Purpose
The single module in the app permitted to touch `console` (`no-console` is an error elsewhere). It gates every write by a severity ceiling and, for `debug`/`info`, an opt-in scope set. Both are read once from env/runtime config at module load.

## Key elements
- `LogLevel`: `'error' | 'warn' | 'info' | 'debug'`, derived from the internal `LEVELS` array, whose order is the severity ordering.
- `LogScopes` (interface) / `LogScope`: the closed set of areas (`router`, `http`, `observability`). Modules can add their own scope through declaration merging on the `@/infrastructure/utils/logger.ts` module specifier. A typo in a scope is a compile error.
- `debug(scope, ...parts)` / `info(scope, ...parts)`: scoped output, written to `console.debug` / `console.info` with a `[scope]` prefix. They appear only if the level allows it and the scope is enabled.
- `warn(...parts)` / `error(...parts)`: unscoped; only the level ceiling applies.
- `logger`: grouped object `{ debug, info, warn, error }`, for call sites that prefer `logger.debug(...)`.

## Relationships
- Imports `runtimeValue` from `@/infrastructure/runtime-config`. Each setting is read first from that runtime value (`APP_LOG_LEVEL`, `APP_LOG_SCOPES`) and falls back to `VITE_APP_LOG_LEVEL` / `VITE_APP_LOG_SCOPES`.
- Has no dependency on the observability store. In production, `error` output reaches the console, where Faro's `getWebInstrumentations()` captures it.
- The graph neighbors listed (such as `src/infrastructure/http/idempotency.ts`, `src/i18n/index.ts`, `src/app/guards/locale-choice.ts`, `src/infrastructure/utils/use-ambient-error.ts`, `src/infrastructure/utils/use-blocking-error.ts`, and the `scripts/` entries) are related through the dependency graph. The logger's own code shows how they would use it: they would import the level-named functions or the `logger` object for output instead of calling `console`.

## Notes
- **Level default:** if `*_LOG_LEVEL` is unset or unrecognised, it falls back to `debug` in dev and `warn` in production. It never silences everything.
- **Scope default:** empty, meaning no `debug`/`info` output. `*` enables all scopes. Entries are trimmed and empty ones dropped, so trailing commas and stray spaces are harmless.
- **Scope filtering:** it applies to `debug`/`info` only. `warn` and `error` are never withheld because of scope.
- **Evaluated once:** changing the env or runtime values after module load has no effect.
