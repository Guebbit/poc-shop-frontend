---
source: tests/unit/docker/runtime-config-entrypoint.spec.ts
source_sha256: 0af49ef10668ea5e4697c7f7385c6ea60d1f3acd7ae26702d8e8a2b3e8ae0b6a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:41:56.966045+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/docker/runtime-config-entrypoint.spec.ts

## Purpose
Vitest unit tests for the two halves of the app's runtime config. They check that `index.html` loads `config.js` from the app's base URL (so a cold deep link like `/en/products/42` still boots with it), and that the Docker entrypoint script `docker/docker-entrypoint.d/40-generate-runtime-config.sh` writes `config.js` correctly from environment variables.

## Key elements
- `indexHtml`: contents of the repo-root `index.html`, read at load time.
- `script`: resolved path to `40-generate-runtime-config.sh`.
- `root`: scratch web root, created in `beforeEach` with `mkdtempSync` under the OS temp dir and removed in `afterEach`.
- `generate(environment)`: runs the script with `sh` via `spawnSync`. The environment contains only `PATH`, `NGINX_HTML_ROOT` (set to `root`) and the given variables. It asserts exit status 0 and returns the contents of the generated `config.js`.
- `describe('index.html runtime config script')`:
  - Expects `<script src="%BASE_URL%config.js"></script>`.
  - Expects no `src="./config.js"`, which a deep link would resolve under the route.
- `describe('40-generate-runtime-config.sh')`:
  - Writes under `NGINX_HTML_ROOT`, and only the keys that are set (e.g. `VITE_API_URL` becomes `"API_URL": "...",`; unset `FARO_URL` is absent).
  - Creates a missing `NGINX_HTML_ROOT` (the image's web root is a tmpfs path that doesn't exist at first start).
  - Maps `VITE_ZAMMAD_URL` to the `ZAMMAD_URL` key.
  - Omits keys whose value is blank.
  - Escapes `"` and drops newlines, so a value can't break out of its string (`a"b\nc` becomes `"APP_NAME": "a\"bc",`).

## Relationships
No graph neighbors; this file has no tracked dependencies on other modules in the graph. It exports nothing.

## Notes
- The script is run for real in a subprocess, not mocked. The tests need a POSIX `sh`.
- The child environment is deliberately minimal, so the host's `VITE_*` variables cannot leak into a case.
- The `index.html` checks are plain string and regex matches on the source, not a rendered or built page.
