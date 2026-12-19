---
source: tests/unit/app/branding.spec.ts
<<<<<<< HEAD
source_sha256: ad8a7c3e44be2ec8ac175445518efbe6cef112b0bc069aa07d25a0d2f282a11c
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:36:04.846173+00:00
=======
generated_at: 2026-12-19T06:33:01.203044+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/branding.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `src/app/utils/branding.ts`, which exposes the two values a derived project changes to give the app its own identity: the brand name and the brand logo source. The tests pin down how each value is resolved from runtime and build-time configuration, and how the logo path is resolved against the app's base URL.

## Key elements
- **`describe('brandName')`**
  - Defaults to `'Guebbit'` when nothing is configured.
  - Prefers the runtime value (`__APP_CONFIG.APP_NAME`) over the build-time `VITE_APP_NAME`.
  - Falls back to `VITE_APP_NAME` when no runtime value is set.
- **`describe('brandLogoSource')`**
  - With no configuration and a base of `/app/`, returns the bundled `guebbit-logo-colored.png` under that base's `images/` folder.
  - Resolves a configured `VITE_APP_LOGO` path against the base, so an `images/…` path ends up under `/app/`.
  - Via `it.each`, returns complete URLs unchanged when set through `__APP_CONFIG.APP_LOGO`: `https://…`, protocol-relative `//…`, and `data:` URIs.

## Relationships
No graph neighbors. The file is self-contained apart from the module under test and Vitest's own stubbing helpers.

## Notes
- The runtime configuration is the `__APP_CONFIG` global, with keys `APP_NAME` and `APP_LOGO`. The build-time values are the env vars `VITE_APP_NAME` and `VITE_APP_LOGO`.
- The tests stub env vars and globals but never unstub them in this file. The "default" tests assume a clean state, so isolation presumably depends on Vitest config such as `unstubEnvs` / `unstubGlobals` or `restoreMocks`. This is not visible here.
=======
Vitest unit tests for `src/app/utils/branding.ts`, the two values a derived project changes to look like its own: the brand name and the brand logo. They check that each reads a deployment value with a build-time fallback, and that the logo path resolves against the app's base so a sub-path deployment still finds it.

## Key elements
- **`brandName` suite**
  - Defaults to `Guebbit` when no deployment names itself.
  - Prefers the runtime value (`__APP_CONFIG.APP_NAME`, stubbed with `vi.stubGlobal`) over the build-time `VITE_APP_NAME` (stubbed with `vi.stubEnv`).
  - Falls back to `VITE_APP_NAME` when no runtime config exists.
- **`brandLogoSource` suite** (takes the base as an argument, e.g. `'/app/'`)
  - With no configuration, returns the bundled logo path (`guebbit-logo-colored.png` under `images/`) joined to the base.
  - Resolves a configured `VITE_APP_LOGO` (a path with a leading slash) against the base, so the result sits under the base.
  - A complete URL in `__APP_CONFIG.APP_LOGO` is returned unchanged. An `it.each` case covers `https://…`, protocol-relative `//…`, and `data:` URLs.

## Relationships
Imports `brandName` and `brandLogoSource` from `src/app/utils/branding.ts`, the module under test. It is not linked to any other file in the dependency graph.

## Notes
- Tests rely on `vi.stubEnv` and `vi.stubGlobal` and don't restore them in this file. The "default" test assumes a clean environment, so unstubbing is presumably handled in Vitest config (`unstubEnvs`/`unstubGlobals`). This isn't visible here.
- The test titles say the logo path is resolved "whatever leading slashes it carries", but only a single leading-slash case is exercised.
>>>>>>> core
