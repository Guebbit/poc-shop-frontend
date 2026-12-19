---
source: tests/unit/infrastructure/runtime-config.spec.ts
generated_at: 2026-12-19T12:21:40.361317+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/runtime-config.spec.ts

## Purpose
Vitest unit tests for `runtimeValue` and `readToursEnabled` from `src/infrastructure/runtime-config.ts`. They cover how the app reads values that the container injects at runtime through a global `__APP_CONFIG` object (set by `config.js`).

## Key elements
- **`afterEach` cleanup**: deletes `globalThis.__APP_CONFIG` after every test, so tests don't affect each other.
- **`describe('runtimeValue')`** checks that:
  - It returns `undefined` when `config.js` never loaded (dev, unit tests, vite preview).
  - It returns the value the container set, e.g. `API_URL`.
  - It trims surrounding whitespace, e.g. `'  My Shop  '` becomes `'My Shop'`.
  - It treats a blank or whitespace-only string as unset, so it never returns an empty override.
  - It returns `undefined` for a key that isn't set, even when other keys are present.
- **`describe('readToursEnabled')`** checks that:
  - Tours are on by default.
  - `TOURS_ENABLED: 'false'` turns them off.
  - Any other value, such as `'true'`, leaves them on.

## Relationships
This file has no graph neighbors. It imports only the module under test, `src/infrastructure/runtime-config.ts`, and sets `__APP_CONFIG` on `globalThis` directly, without mocks.

## Notes
- The tests cast `globalThis` to `{ __APP_CONFIG?: object }` to set the config.
- The tests expect only the exact string `'false'` to disable tours.
