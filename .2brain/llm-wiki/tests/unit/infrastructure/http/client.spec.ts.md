---
source: tests/unit/infrastructure/http/client.spec.ts
generated_at: 2026-12-14T14:44:22.201568+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/client.spec.ts

## Purpose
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
