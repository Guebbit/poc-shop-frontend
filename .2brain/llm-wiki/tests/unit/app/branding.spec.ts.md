---
source: tests/unit/app/branding.spec.ts
generated_at: 2026-12-19T12:14:08.482972+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/branding.spec.ts

## Purpose
Vitest unit tests for `src/app/utils/branding.ts`, which holds the two values a derived project changes to give the app its own identity: the brand name and the brand logo. Each value reads a deployment setting and falls back to a build-time value. The logo path is resolved against the app's base path so sub-path deployments still find it.

## Key elements
- **`brandName` suite**
  - With nothing configured, returns `Guebbit`.
  - With both `VITE_APP_NAME` (build-time env) and `__APP_CONFIG.APP_NAME` (runtime global) set, the runtime value wins.
  - With only `VITE_APP_NAME` set, that value is used.
- **`brandLogoSource` suite** (takes the base path, e.g. `'/app/'`)
  - With no logo configured, returns the bundled logo (`guebbit-logo-colored.png`) under the base's `images/` directory.
  - A configured `VITE_APP_LOGO` path (the test uses an `acme.svg` under `images/`) is resolved against the base, regardless of leading slashes.
  - A complete URL set through `__APP_CONFIG.APP_LOGO` is returned unchanged. Covered forms are `https://…`, protocol-relative `//…`, and `data:` URLs (via `it.each`).

## Relationships
Imports `brandLogoSource` and `brandName` from `src/app/utils/branding.ts`, the only module under test. No other files interact with it.

## Notes
- Tests use `vi.stubEnv` and `vi.stubGlobal` to set `VITE_APP_NAME`, `VITE_APP_LOGO` and `__APP_CONFIG`. The file never unstubs them. Isolation between tests (the default-value cases run first) depends on the Vitest config, for example `unstubEnvs` and `unstubGlobals`, which is not visible here.
- The runtime-over-build precedence is asserted explicitly only for the name. The logo tests exercise the runtime `APP_LOGO` only with full URLs, and the build-time `VITE_APP_LOGO` only with a path.
