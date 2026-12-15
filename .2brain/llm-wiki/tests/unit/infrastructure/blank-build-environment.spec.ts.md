---
source: tests/unit/infrastructure/blank-build-environment.spec.ts
source_sha256: 44e2a321142a4ac1ff80503ed095cb194da4f2c4cba1b7bcbb7dca59b039f698
context_sha256: 6be23e3bfaa666b6f70ec9bb48c88b61ac392eecdf5754e49fcc87bba25ed34b
generated_at: 2026-12-14T14:43:23.502003+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/blank-build-environment.spec.ts

## Purpose
Unit tests verifying that a `VITE_*` build variable left blank in `.env` (which arrives as `''`, not `undefined`) is treated as "not set". Modules that read these variables at load time must fall back to their defaults rather than letting the empty string through, which with `??` would cause things like a `NaN` timeout, a blank locale, or a blank empty-value glyph. The code under test uses `||` for these reads.

## Key elements
- `loadWith(environment, load)` — helper that calls `vi.resetModules()`, stubs each given variable with `vi.stubEnv`, then runs the supplied dynamic import. This makes the module-scope env reads run again on every test.
- `afterEach` hook — deletes `globalThis.__APP_CONFIG`, so state doesn't leak between tests.
- Test cases in `describe('a blank build variable is treated as unset')`:
  - **HTTP client** (`src/infrastructure/http/client.ts`): with `VITE_AXIOS_TIMEOUT` and `VITE_API_URL` blank, `instance.defaults.timeout` is `10_000` and `baseURL` is `''`.
  - **Formatters** (`src/infrastructure/utils/formatters.ts`): with `VITE_APP_EMPTY_VALUE` blank, `EMPTY_VALUE` is `'—'`.
  - **i18n** (`@/i18n`): with `VITE_APP_DEFAULT_LOCALE` and `VITE_APP_FALLBACK_LOCALE` blank, `i18n.global.locale.value` and `fallbackLocale.value` are both `'en'`.
  - **Locale overrides** (`src/infrastructure/locale-overrides.ts`): with `VITE_LOCALE_APP` blank, `localeApp()` returns `'demo-fe'`.

## Relationships
The listed graph neighbors (`scripts/lighthouse/evaluate.ts`, `tests/cross-cutting/module-map.spec.ts`) are not imported or referenced in this file. The file's only dependencies are `vitest` and the four application modules it imports dynamically.

## Notes
- Modules are imported dynamically inside each test, after the env is stubbed. A static import would read the variables before the stub applies.
- Only the blank (`''`) case is covered; set and unset (`undefined`) values are not tested here.
