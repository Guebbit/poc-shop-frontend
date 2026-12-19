---
source: tests/unit/infrastructure/http/client.spec.ts
generated_at: 2026-12-19T12:18:51.561612+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/client.spec.ts

## Purpose
Unit tests for the shared axios instance exported from `src/infrastructure/http/client.ts`. The client reads its base URL and timeout at import time and has fallbacks for both. A missing value could silently send relative calls to the dev server or leave requests with no effective timeout. Each configuration path is therefore tested by re-importing the module.

## Key elements
- `loadClient(environment)`: a helper that calls `vi.resetModules()`, stubs each given env var with `vi.stubEnv` (`undefined` for unset ones), and dynamically imports the client module (`src/infrastructure/http/client.ts`, via the `@/` alias). This makes the module-scope env reads run again.
- `afterEach` cleanup: deletes `globalThis.__APP_CONFIG` so runtime config doesn't leak between tests.
- Tests in `describe('axios instance defaults')`:
  - **Environment values**: `VITE_API_URL` and `VITE_AXIOS_TIMEOUT` (`'2500'`) become `baseURL` and a numeric `timeout` of `2500`.
  - **Fallbacks**: with both unset, `baseURL` is `''` and `timeout` is `10_000`. The empty string is deliberate. An undefined `baseURL` gives the same result in axios only by accident.
  - **Credentials**: `withCredentials` is `true`, so the httpOnly refresh cookie is sent with every call.
  - **Runtime override**: `globalThis.__APP_CONFIG` with `API_URL` and `AXIOS_TIMEOUT` (`'5000'`) takes precedence over the build-time `VITE_*` values.

## Relationships
The listed graph neighbors (`scripts/lighthouse/evaluate.ts` and `tests/cross-cutting/module-map.spec.ts`) are not referenced in this file's content. The only runtime dependency visible here is the client module under test, `src/infrastructure/http/client.ts`, through its `instance` export.

## Notes
- Every test goes through `loadClient`, which calls `vi.resetModules()`. A static top-level import of the client would freeze the env reads and defeat these tests.
- Env values are strings and are asserted to become numbers (`'2500'` → `2500`).
- The runtime-config test sets `__APP_CONFIG` on `globalThis` before the import. `afterEach` removes it afterward.
