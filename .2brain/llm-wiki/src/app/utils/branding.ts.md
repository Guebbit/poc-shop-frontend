---
source: src/app/utils/branding.ts
source_sha256: 6b655265559d09c68f671f250c5957ee965a2c1c47068a7259b7a906f19eff15
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:54:18.733421+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/utils/branding.ts

## Purpose
Centralizes the two values a derived project changes to look like its own: the product name and the logo. Both come from deployment configuration (`VITE_APP_NAME`, `VITE_APP_LOGO`) and can be overridden in a running container, so rebranding requires no source edits.

## Key elements
- `brandName(): string` — returns the name shown after every page title in the browser tab, and alone on routes that declare no title. Resolution order: runtime `APP_NAME`, then `import.meta.env.VITE_APP_NAME`, then the default `Guebbit`.
- `brandLogoSource(baseUrl: string): string` — returns the `src` for the app bar logo. Resolution order: runtime `APP_LOGO`, then `import.meta.env.VITE_APP_LOGO`.
  - If neither is set, it returns `${baseUrl}images/guebbit-logo-colored.png`.
  - If the configured value has a scheme (e.g. `https:`) or is protocol-relative (`//`), it is returned unchanged.
  - Otherwise leading slashes are stripped and the value is appended to `baseUrl`, so sub-path deployments still resolve it.

## Relationships
Imports `runtimeValue` from `@/infrastructure/runtime-config`, which supplies the container-time overrides that take precedence over the build-time Vite env values. No other graph neighbors are recorded.

## Notes
- `baseUrl` is expected to be Vite's `BASE_URL`, which ends in a slash; the function does not add one.
- Runtime values win over build-time values, and empty strings fall through to the next source because the code uses `||`.
- The default logo path is relative to the app's base, so it works under a sub-path deployment.
