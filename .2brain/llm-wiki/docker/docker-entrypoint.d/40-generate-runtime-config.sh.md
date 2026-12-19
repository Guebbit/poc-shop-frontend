---
source: docker/docker-entrypoint.d/40-generate-runtime-config.sh
generated_at: 2026-12-19T10:43:16.271715+00:00
model: claude-code:claude-sonnet-5-5
---

# docker/docker-entrypoint.d/40-generate-runtime-config.sh

## Purpose
Container startup script that writes `config.js` into the web root from the container's own environment on every start. Changing config therefore means restarting the container, not rebuilding the image. The official nginx image sources executable `*.sh` files in `/docker-entrypoint.d/` before launching nginx, so it runs automatically. The generated file sets `window.__APP_CONFIG`, which the app reads at runtime. Per the file's comments, every value already ships to the browser in the compiled bundle, so none of them are secrets.

## Key elements
- `HTML_ROOT` / `CONFIG_FILE`: the web root is `NGINX_HTML_ROOT`, defaulting to `/usr/share/nginx/html`. The output goes to `$HTML_ROOT/config.js`. The script runs `mkdir -p` on the root first, because the image points it at a tmpfs (`/tmp/runtime/html`) that is empty on first start.
- `json_escape`: escapes backslashes and double quotes with `sed`, then strips control characters (`\000-\037`) with `tr`. This stops a newline in an env var from breaking the generated JS.
- `config_entry key value`: prints one `"KEY": "value",` line, or nothing if the value is empty or unset. An omitted key reads as `undefined`.
- Main block: writes `window.__APP_CONFIG = { ... };` with one `config_entry` call per whitelisted variable, each mapping a `VITE_*` env var to a short key. Examples are `VITE_API_URL` to `API_URL` and `VITE_APP_NAME` to `APP_NAME`.
  - The groups are API, app identity and locale, logging, upload and cart limits, Faro, Umami, tours and Zammad.
- Last line: `echo "$0: wrote $CONFIG_FILE"`.

## Relationships
No graph neighbors, so there are no tracked dependencies on other files. The script's comments mention a few outside pieces:
- A TypeScript reader (`src/infrastructure/runtime-config.ts`) consumes `window.__APP_CONFIG`.
- `index.html` loads the generated file before the app bundle.
- A Lighthouse build script runs these same generator scripts with `NGINX_HTML_ROOT` pointed at its own folder.
- The design and whitelist are documented under "Runtime configuration" in the operations docs.

These are references in comments only, not graph relationships.

## Notes
- Uses `set -eu`. Every variable is read with `${VAR:-}`, so unset variables don't abort the script.
- Each entry ends with a trailing comma, including the last one. That is valid in a JS object literal, so no entry needs special handling.
- Every value is emitted as a quoted string, including numeric ones such as `AXIOS_TIMEOUT` and `MAX_UPLOAD_BYTES`. Any conversion must happen in the reader.
- To expose a new setting, add a `config_entry` line here and update the whitelist in the docs and the reader.
- Only variables listed in the script reach the browser. Other env vars are ignored.
