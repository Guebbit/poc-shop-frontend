---
source: tests/unit/infrastructure/http/client.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:44:22.201568+00:00
=======
generated_at: 2026-12-19T06:36:53.757658+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/client.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for the shared axios instance exported from `src/infrastructure/http/client.ts`. The module reads its base URL and timeout from the environment at import time, with fallbacks. A missing value would fail silently, either by sending relative calls to the dev server or by letting requests hang forever. These tests check each configuration path separately.

## Key elements
- `loadClient(environment)`: helper that calls `vi.resetModules()`, stubs each given variable with `vi.stubEnv` (`undefined` unsets it), then dynamically imports `src/infrastructure/http/client.ts` (via the `@/infrastructure/http/client.ts` alias). This re-runs the module-scope env reads on every call.
- `afterEach`: deletes `globalThis.__APP_CONFIG` so runtime config doesn't leak between tests.
- Test: env values. `VITE_API_URL` and `VITE_AXIOS_TIMEOUT` (`'2500'`) become `baseURL` `'http://api.test'` and numeric `timeout` `2500`.
- Test: fallbacks. With both variables unset, `baseURL` is `''` and `timeout` is `10_000`.
- Test: credentials. `withCredentials` is `true`, so the httpOnly refresh cookie travels with every call.
- Test: runtime override. `globalThis.__APP_CONFIG` (`API_URL`, `AXIOS_TIMEOUT`) takes precedence over the build-time `VITE_*` values.

## Relationships
The graph neighbors, `scripts/lighthouse/evaluate.ts` and `tests/cross-cutting/module-map.spec.ts`, are not referenced in this file's content, so no direct interaction is visible. The only source dependency is `src/infrastructure/http/client.ts`, which provides the `instance` export under test.

## Notes
- The fallback `baseURL` is asserted as an empty string, not `undefined`. The comment says axios treats `undefined` as "no prefix", which gives the same result by accident rather than by decision.
- The timeout is asserted as a number even though the env and runtime values are strings.
- Every test needs a fresh import, so always go through `loadClient`. A static import would freeze the config at first load.
=======
Unit tests for the shared axios instance exported from `src/infrastructure/http/client.ts`. The client reads its defaults from the environment at import time, and each of those reads has a fallback. A missing or misread value would fail silently: relative calls would hit the dev server, or a hung request would never time out. The tests load the module once per scenario to cover each branch.

## Key elements
- `loadClient(environment)`: a helper that calls `vi.resetModules()`, stubs each given env var with `vi.stubEnv` (`undefined` unsets it), then dynamically imports `src/infrastructure/http/client.ts` (through the `@/` alias). This makes the module-scope env reads run again.
- `afterEach` hook: deletes `globalThis.__APP_CONFIG` so runtime config doesn't leak between tests.
- Test cases in the `axios instance defaults` suite:
  - **Environment values:** `VITE_API_URL` and `VITE_AXIOS_TIMEOUT` set to `http://api.test` and `'2500'` give `baseURL` `http://api.test` and `timeout` `2500` (a number).
  - **Fallbacks:** with both unset, `baseURL` is `''` and `timeout` is `10_000`. The empty string is deliberate, because an undefined `baseURL` only happens to behave the same way in axios.
  - **Credentials:** `withCredentials` is `true`, so the httpOnly refresh cookie is sent with every call.
  - **Runtime config precedence:** `globalThis.__APP_CONFIG` with `API_URL` and `AXIOS_TIMEOUT` (`'5000'`) overrides the build-time `VITE_*` values. The result is `baseURL` `http://runtime.test` and `timeout` `5000`.

## Relationships
The graph lists `scripts/lighthouse/evaluate.ts` and `tests/cross-cutting/module-map.spec.ts` as neighbors. This file doesn't import either of them, and its content shows no direct interaction with them. Its only dependency is the module under test, `src/infrastructure/http/client.ts`, which it uses through the `instance` export.

## Notes
- Tests must go through `loadClient`. A static import would evaluate the env reads only once.
- `vi.stubEnv` is used to set and unset env vars. Nothing in the file restores them after each test, so any restoring would have to come from Vitest configuration.
- The runtime config global is `__APP_CONFIG`. Its keys, `API_URL` and `AXIOS_TIMEOUT`, drop the `VITE_` prefix.
>>>>>>> core
