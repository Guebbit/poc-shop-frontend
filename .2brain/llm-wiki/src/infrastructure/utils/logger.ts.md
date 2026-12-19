---
source: src/infrastructure/utils/logger.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:03:30.609842+00:00
=======
source_sha256: 67bc12a181c78c4f8ce2a9adbd16cbeb251bda7a22dcf66ffad927f076606424
context_sha256: 70dced19cd6cd81507fe5d3229576e301c75a58f8ad0e9efeaec29fb1561ac32
generated_at: 2026-12-19T06:09:53.924552+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/logger.ts

## Purpose
<<<<<<< HEAD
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
=======
The single module in the app allowed to touch `console` (`no-console` is an error everywhere else). It gates every write by a severity ceiling and, for `debug`/`info`, an opt-in scope set. Both are read once from env vars at module load.

## Key elements
- `LogLevel` — `'error' | 'warn' | 'info' | 'debug'`, derived from the internal `LEVELS` array (most severe first, so array position is the ordering).
- `LogScopes` (interface) / `LogScope` (`keyof LogScopes`) — the closed set of areas: `router`, `http`, `observability`. Modules add their own scope through declaration merging on this module (the `declare module` path is the `@/`-aliased path to this file). A typo is a compile error.
- `resolveLevel()` — reads `APP_LOG_LEVEL` via `runtimeValue`, falling back to `VITE_APP_LOG_LEVEL`. An unrecognised or missing value defaults to `debug` in dev and `warn` in production.
- `resolveScopes()` — reads `APP_LOG_SCOPES` via `runtimeValue`, falling back to `VITE_APP_LOG_SCOPES`. It parses a comma-separated list into a `Set`, trimming entries and dropping empty ones. The default is empty.
- `debug(scope, ...parts)` / `info(scope, ...parts)` — emit through `console.debug` / `console.info`, prefixed with `[scope]`. They require both the level to be met and the scope to be enabled (`*` enables all).
- `warn(...parts)` / `error(...parts)` — level-gated only and never scope-filtered.
- `logger` — grouped object `{ debug, info, warn, error }` for `logger.debug(...)`-style call sites.

## Relationships
- Depends on `@/infrastructure/runtime-config` (`runtimeValue`) for runtime overrides of the log level and scopes.
- The listed neighbors (components, route guards, i18n, HTTP idempotency, config, locale overrides, the `use-ambient-error` / `use-blocking-error` composables, and the e2e, Lighthouse and mutation scripts) are linked to it in the dependency graph. The file's content shows only the exports they would consume, and it doesn't show what each one calls.

## Notes
- Level and scopes are resolved once at import, so changing the env vars at runtime has no effect.
- Runtime config (`runtimeValue`) takes precedence over the build-time `import.meta.env` value.
- `warn` and `error` are never withheld for an area nobody opted into.
- In production, `error` still reaches the console on purpose. Faro's `getWebInstrumentations()` captures console errors, so the module needs no dependency on the observability store, and failures before Faro initialises still leave a trace.
- An invalid `VITE_APP_LOG_LEVEL` falls back to the environment default instead of silencing output.
- Each `console.*` call carries an `eslint-disable-next-line no-console` comment.
- The default scope set is empty, so scoped `debug`/`info` output is off unless opted into.
>>>>>>> core
