---
source: tests/unit/docker/runtime-config-entrypoint.spec.ts
generated_at: 2026-12-19T12:17:12.189558+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/docker/runtime-config-entrypoint.spec.ts

## Purpose
Vitest spec covering both halves of the app's runtime config. `index.html` must load `config.js` from the app's base, so a cold deep link such as `/en/products/42` still boots with it. The Docker entrypoint script `docker/docker-entrypoint.d/40-generate-runtime-config.sh` must write that file correctly from environment variables.

## Key elements
- `indexHtml`: contents of the repo-root `index.html`, read at module load.
- `script`: resolved path to `docker/docker-entrypoint.d/40-generate-runtime-config.sh`.
- `root` / `beforeEach` / `afterEach`: each test gets a fresh temp directory (`runtime-config-` prefix under the OS tmpdir), removed afterwards.
- `generate(environment)`: runs the script with `sh`. The environment contains only `PATH`, `NGINX_HTML_ROOT` (set to `root`) and the given variables. It asserts exit status 0 and returns the contents of `config.js` in `root`.
- `describe('index.html runtime config script')`:
  - The HTML contains `<script src="%BASE_URL%config.js"></script>`.
  - The HTML has no `src="./config.js"`, which a deep link would resolve under the route.
- `describe('40-generate-runtime-config.sh')`:
  - Only variables that are set are written. `VITE_API_URL` becomes `"API_URL": "...",` and `FARO_URL` is absent.
  - A missing `NGINX_HTML_ROOT` directory is created.
  - `VITE_ZAMMAD_URL` is written as `ZAMMAD_URL`.
  - A blank value is omitted.
  - A `"` is escaped and a newline is dropped, so a value can't break out of the string. `VITE_APP_NAME='a"b\nc'` produces `"APP_NAME": "a\"bc",`.

## Relationships
This file has no graph neighbors and imports no other project modules. It uses only Vitest and Node built-ins. Outside the module graph, it reads `index.html` and runs the entrypoint script as a subprocess, both located by relative path.

## Notes
- The environment is deliberately minimal (`PATH` plus the listed variables), so the script can't pick up values from the host environment.
- The "creates a missing NGINX_HTML_ROOT" test reflects the image's web root being a tmpfs path that doesn't exist at first start.
- `VITE_*` input variables map to runtime keys with the prefix removed (`API_URL`, `ZAMMAD_URL`, `APP_NAME`).
- The tests run the real shell script through `sh`, so they need a POSIX shell on the test machine.
