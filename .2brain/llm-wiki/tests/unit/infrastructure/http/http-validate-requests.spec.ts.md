---
source: tests/unit/infrastructure/http/http-validate-requests.spec.ts
source_sha256: 7e96dd96f3a344dd28f161c212cc8e39f8ca58336aec80742e9ab4c38bde5a9b
context_sha256: 52f3dee6933b35962389244f544c50c682670d4de902a4c75d46279f52d913f3
generated_at: 2026-12-14T14:45:49.970092+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/http-validate-requests.spec.ts

## Purpose
Unit spec for the request-validation layer of `orvalMutator` (toggled by `VITE_VALIDATE_REQUESTS`), the counterpart of the response-validation layer. It runs the full mutator path against a real HTTP server (MSW) to show that a call site that skipped `toRequestBody` fails loudly, and that a correctly shaped body is sent unchanged. Validation never rewrites a body.

## Key elements
- `API`: origin of the stub API (`http://api.test`).
- `received`: captures the body the stub `PATCH /account` handler received, so tests can assert it went out untouched (or never went out).
- `loadHttp()`: resets modules, stubs `VITE_API_URL`, then imports `@/infrastructure/http` and registers the enabled modules' schema rows (`loadResponseSchemas(collectModuleResponseSchemas(enabledModules))`), as `src/main.ts` does at boot. Without these rows no body schema can be resolved.
- `patchAccount(data)`: sends `PATCH /account` through `orvalMutator`. That operation's body schema (`UpdateAccountBody`) refuses `phone: ''`.
- `beforeEach`: sets a fresh Pinia, clears `received`, and installs the stub `PATCH /account` handler that records the JSON body.
- `describe('orvalMutator request validation')` cases:
  - Off by default under Vitest, so partial bodies pass.
  - With `VITE_VALIDATE_REQUESTS=true`, a body the contract refuses is rejected with an error naming the field, and nothing is sent.
  - A conforming body (`phone: null`) is sent exactly as given.
  - Never rewrites: `username: null` is rejected rather than repaired.
  - `VITE_VALIDATE_REQUESTS=false` disables validation.
  - Report-only in PROD: the error goes to the observability store's `captureException` (the Faro report) and the request is still sent.
  - PROD plus `VITE_CONTRACT_THROW=true` (the e2e build): throws like dev and never sends.
  - Skips `FormData` (multipart) bodies.
  - Fails open for a route absent from the schema table.
  - Bodyless calls (e.g. `GET`) are never checked.

## Relationships
- `tests/support/unit/msw-server.ts`: supplies the shared MSW `server`. The spec registers per-test handlers on it for `PATCH /account`, `POST /nope` and `GET /account`.
- `tests/unit/app/development-panel.spec.ts`: no direct interaction is visible in this file.

## Notes
- The file starts with a `// requires-module: account` marker, since it depends on the `account` module's schemas.
- Env flags (`VITE_VALIDATE_REQUESTS`, `PROD`, `VITE_CONTRACT_THROW`) are set with `vi.stubEnv`. `loadHttp()` calls `vi.resetModules()` on each use, so the flags apply to a freshly loaded module.
- Tests return promises instead of using `async/await`.
