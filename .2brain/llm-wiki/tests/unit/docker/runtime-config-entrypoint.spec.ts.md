---
source: tests/unit/docker/runtime-config-entrypoint.spec.ts
<<<<<<< HEAD
source_sha256: 0af49ef10668ea5e4697c7f7385c6ea60d1f3acd7ae26702d8e8a2b3e8ae0b6a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:41:56.966045+00:00
=======
generated_at: 2026-12-19T06:35:24.706614+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/docker/runtime-config-entrypoint.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for the two halves of the app's runtime configuration. The first half is `index.html`, which must load `config.js` from the app's base so a cold deep link such as `/en/products/42` still boots with it. The second half is the entrypoint script `docker/docker-entrypoint.d/40-generate-runtime-config.sh`, which writes `config.js` from environment variables.

## Key elements
- `indexHtml`: the contents of the repo-root `index.html`, read once at module load.
- `script`: the resolved path to `docker/docker-entrypoint.d/40-generate-runtime-config.sh`.
- `root`: a scratch web root. `beforeEach` creates it with `mkdtempSync` under the OS temp dir, and `afterEach` removes it.
- `generate(environment)`: runs the script with `sh` using `spawnSync`. The child's environment is only `PATH`, `NGINX_HTML_ROOT` (set to `root`) and the variables passed in. It asserts exit status 0 and returns the contents of the generated `config.js`.
- `describe('index.html runtime config script')`:
  - Asserts that `index.html` contains `<script src="%BASE_URL%config.js"></script>`.
  - Asserts that `index.html` has no `src="./config.js"`, because a document-relative path would resolve under the route on a deep link.
- `describe('40-generate-runtime-config.sh')`:
  - Writes `config.js` under `NGINX_HTML_ROOT` and includes only the keys that are set. For example, setting `VITE_API_URL` produces `"API_URL": "http://localhost:3100",` and no `FARO_URL` appears.
  - Creates `NGINX_HTML_ROOT` if it is missing. The image's web root is a tmpfs path that does not exist at first start.
  - Writes `VITE_TOURS_ENABLED=false` as `"TOURS_ENABLED": "false",`.
  - Omits a key whose value is blank.
  - Escapes a double quote and drops a newline, so `a"b\nc` becomes `"APP_NAME": "a\"bc",` and a value cannot break out of the string.

## Relationships
The file has no graph neighbors. It does not import any application modules. Outside the graph, it reads `index.html` and runs `docker/docker-entrypoint.d/40-generate-runtime-config.sh` directly from disk.

## Notes
- The script is executed for real in a child `sh` process, not mocked. Running the tests therefore requires `sh` on the machine.
- The child's environment is limited to `PATH` plus the test's own variables, so host environment variables cannot leak into a test.
- The `index.html` checks are string assertions on the file's contents. They do not run Vite.
>>>>>>> core
