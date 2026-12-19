---
source: tests/unit/infrastructure/runtime-config.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:49:06.332586+00:00
=======
generated_at: 2026-12-19T06:39:47.249207+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/runtime-config.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `runtimeValue` and `readToursEnabled` from `src/infrastructure/runtime-config.ts`. They verify how the app reads values from a container-injected global config (`globalThis.__APP_CONFIG`, populated by `config.js` at runtime).

## Key elements
- **`afterEach` cleanup**: deletes `globalThis.__APP_CONFIG` after every test, so tests don't leak state into each other.
- **`describe('runtimeValue')`**: covers these cases:
  - Returns `undefined` when `config.js` never loaded (dev, unit tests, `vite preview`).
  - Returns the value the container set (e.g. `API_URL`).
  - Trims surrounding whitespace (`'  My Shop  '` becomes `'My Shop'`).
  - Treats a blank/whitespace-only string as unset, so it is never an empty override.
  - Returns `undefined` for a key that was not set, even when other keys are present (`LOCALE_APP`).
- **`describe('readToursEnabled')`**: covers these cases:
  - Defaults to `true` when no config is present.
  - Returns `false` when `TOURS_ENABLED` is `'false'`.
  - Stays `true` for any other value, e.g. `'true'`.

## Relationships
This file has no dependency-graph neighbors. It imports `@/infrastructure/runtime-config.ts` directly as the module under test, but that import is not listed as a graph neighbor.

## Notes
- Tests set the config by assigning `globalThis.__APP_CONFIG` through a type cast (`as { __APP_CONFIG?: object }`), not through any app API.
- The config values used in the tests are strings. Only the exact string `'false'` disables tours in the tested cases.
=======
Vitest unit tests for `runtimeValue` and `readToursEnabled` from `src/infrastructure/runtime-config.ts`. They check how the app reads runtime configuration that a container injects through `globalThis.__APP_CONFIG` (the `config.js` mechanism).

## Key elements
- **`afterEach` cleanup**: deletes `globalThis.__APP_CONFIG` after every test, so tests don't affect each other.
- **`describe('runtimeValue')`**:
  - Returns `undefined` when `__APP_CONFIG` was never set (dev, unit tests, vite preview).
  - Returns the value the container set, for example `API_URL`.
  - Trims surrounding whitespace, for example `'  My Shop  '` becomes `'My Shop'`.
  - Treats a blank or whitespace-only string as unset (`undefined`), so it never produces an empty override.
  - Returns `undefined` for a key that isn't set, even when other keys are present (`LOCALE_APP` is the example).
- **`describe('readToursEnabled')`**:
  - Defaults to `true` when no config is present.
  - Returns `false` only when `TOURS_ENABLED` is `'false'`.
  - Returns `true` for any other value, such as `'true'`.

## Relationships
- The dependency graph lists no neighbors for this file.
- It imports `readToursEnabled` and `runtimeValue` from `@/infrastructure/runtime-config.ts`, the module it tests.

## Notes
- Tests set `__APP_CONFIG` by casting `globalThis` to `{ __APP_CONFIG?: object }`. They remove it with `Reflect.deleteProperty` rather than assigning `undefined`.
- The tests cover the string value `'false'` but no other disabling values, such as `'FALSE'` or `'0'`.
>>>>>>> core
