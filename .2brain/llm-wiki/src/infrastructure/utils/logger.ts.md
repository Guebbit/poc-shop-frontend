---
source: src/infrastructure/utils/logger.ts
generated_at: 2026-12-19T11:05:21.141276+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/logger.ts

## Purpose
The single module in the app allowed to touch `console` (`no-console` is an error elsewhere). It gates every write behind a severity ceiling and, for `debug`/`info`, an opt-in scope set. Both are read once from config at module load.

## Key elements
- `LogLevel`: `'error' | 'warn' | 'info' | 'debug'`, derived from the internal `LEVELS` array (most severe first). Array position defines the ordering.
- `LogScopes` (interface) / `LogScope` (type): the closed set of areas (`router`, `http`, `observability`). Modules add their own scope by declaration merging on the `@/infrastructure/utils/logger.ts` module specifier (an import alias for this file). A typo in a scope is a compile error.
- `resolveLevel()`: reads `APP_LOG_LEVEL` via `runtimeValue`, falling back to `VITE_APP_LOG_LEVEL`. An unrecognised or missing value defaults to `debug` in dev and `warn` in production.
- `resolveScopes()`: reads `APP_LOG_SCOPES` via `runtimeValue`, falling back to `VITE_APP_LOG_SCOPES`. It parses a comma-separated list into a `Set` and ignores blanks. The default is empty, which means no scoped output.
- `debug(scope, ...parts)` and `info(scope, ...parts)`: emit only if the level allows it and the scope is enabled (or `*` is set). Output is prefixed with `[scope]`.
- `warn(...parts)` and `error(...parts)`: gated by level only, never by scope.
- `logger`: grouped object `{ debug, info, warn, error }` for `logger.debug(...)`-style call sites.

## Relationships
- Depends on `@/infrastructure/runtime-config` (`runtimeValue`) for runtime-overridable config values.
- Neighbors such as `src/infrastructure/http/idempotency.ts`, `src/infrastructure/config.ts`, `src/i18n/index.ts`, `src/app/guards/locale-choice.ts`, `src/infrastructure/locale-overrides.ts`, `use-ambient-error.ts` and `use-blocking-error.ts` sit in the dependency graph as consumers. The `scripts/` entries (e2e, lighthouse, mutation CLI) and the Vue components are also linked this way. This file doesn't show what they call.

## Notes
- Level and scopes are fixed at import time. Changing the env vars afterwards has no effect.
- Scopes never suppress `warn` or `error`.
- In production, `error` still reaches the console on purpose. Faro's `getWebInstrumentations()` captures console errors, so the logger needs no dependency on the observability store. Errors from before Faro initialises still leave a trace.
- Each console call carries an `eslint-disable-next-line no-console` comment, since this module is the one console boundary.
- The default scope set is empty, so `debug`/`info` produce nothing until `VITE_APP_LOG_SCOPES` (or `*`) is set. This holds even at the `debug` level.
