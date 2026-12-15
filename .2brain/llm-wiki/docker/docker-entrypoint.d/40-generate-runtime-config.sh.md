---
source: docker/docker-entrypoint.d/40-generate-runtime-config.sh
source_sha256: aed31c01d6c95a3daf5afe7327b8994d75775b480f7164c845b5d66ab660d419
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:22:59.119806+00:00
model: claude-code:claude-sonnet-5-5
---

# docker/docker-entrypoint.d/40-generate-runtime-config.sh

## Purpose
Container startup script that writes `config.js` into the web root from the container's own environment on every start, so a config change needs only a restart, not a rebuild. The official nginx image sources every executable `*.sh` in `/docker-entrypoint.d/` before launching nginx, so this runs automatically. The generated file sets `window.__APP_CONFIG`, which the frontend reads at runtime. All values already ship to the browser in the compiled bundle, so none are secrets.

## Key elements
- `HTML_ROOT` / `CONFIG_FILE`: the web root is `NGINX_HTML_ROOT`, defaulting to `/usr/share/nginx/html`. The output file is `$HTML_ROOT/config.js`. The script runs `mkdir -p` on the root first, because the image points it at a tmpfs (`/tmp/runtime/html`) that is empty on first start.
- `json_escape`: escapes backslashes and double quotes, then strips control characters (including newlines) so an operator-supplied value cannot break the generated script.
- `config_entry KEY VALUE`: prints one `  "KEY": "VALUE",` line, or nothing when the value is empty or unset.
- Main block: writes `window.__APP_CONFIG = { ... };`, mapping each `VITE_*` environment variable to a key with the prefix dropped. For example, `VITE_API_URL` becomes `API_URL`. The covered groups are:
  - API: `API_URL`, `API_SSE`, `AXIOS_TIMEOUT`
  - App and locale: `APP_NAME`, `APP_LOGO`, `LOCALE_APP`, `APP_DEFAULT_LOCALE`, `APP_FALLBACK_LOCALE`, `APP_EMPTY_VALUE`
  - Logging: `APP_LOG_LEVEL`, `APP_LOG_SCOPES`
  - Limits and polling: `MAX_UPLOAD_BYTES`, `CART_STOCK_POLL_SECONDS`
  - Faro: `FARO_URL`, `FARO_APP_NAME`, `FARO_APP_VERSION`, `FARO_ENVIRONMENT`
  - Umami: `UMAMI_SRC`, `UMAMI_WEBSITE_ID`, `UMAMI_REQUIRE_CONSENT`
  - Other: `TOURS_ENABLED`, `ZAMMAD_URL`
- Final `echo`: logs `<script>: wrote <path>`.

## Relationships
This file has no graph neighbors and no tracked dependencies on other files. It is run by the nginx image's entrypoint, not imported by other code.

## Notes
- The script runs under `set -eu` and is POSIX `sh`.
- Unset or blank variables are omitted. The reader then sees `undefined`, the same as if `config.js` had never been written.
- Every entry ends in a trailing comma, including the last one. This is valid in a JS object literal, so no entry needs special-casing.
- Adding a new runtime setting means adding a `config_entry` line here. Only variables listed in this script reach the browser.
- The script's comments mention `src/infrastructure/runtime-config.ts` as the reader, `index.html` as the loader, `scripts/lighthouse/build.ts` as a user of `NGINX_HTML_ROOT`, and `docs/operate/environment.md` for the design and whitelist.
