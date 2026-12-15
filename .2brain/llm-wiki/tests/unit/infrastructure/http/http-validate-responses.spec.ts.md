---
source: tests/unit/infrastructure/http/http-validate-responses.spec.ts
source_sha256: 4a198bf5490dbd9834198a46f025f8c54893b15ce9ac39e94407095005f221d8
context_sha256: 34818d25dc6c6cca5b4c3d7fbcb1b2dfb9a7d0ef2ed52379f8fc649069108dcf
generated_at: 2026-12-14T14:46:06.293006+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/http-validate-responses.spec.ts

## Purpose
Unit tests for `orvalMutator`'s response contract-validation layer (`VITE_VALIDATE_RESPONSES`). The tests run against a real msw-backed HTTP server rather than a stubbed axios adapter, so requests go through the interceptor chain the mutator actually uses. The file is gated with `// requires-module: account`.

## Key elements
- `API` — constant origin (`http://api.test`) for the stub API.
- `loadHttp()` — helper that calls `vi.resetModules()`, stubs `VITE_API_URL`, and dynamically imports `@/infrastructure/http`, `response-schema-map`, `@/kernel/registry` and `@/modules`. It then awaits `loadResponseSchemas(collectModuleResponseSchemas(enabledModules))`, runs `installInterceptors`, and resolves with the fresh http module. This mirrors the boot wiring in `src/main.ts`.
- `beforeEach` — sets a fresh Pinia (`setActivePinia(createPinia())`).
- `describe('orvalMutator contract validation')` — the tests, which cover:
  - **Defaults:** validation is off under Vitest (MODE is `test`) and on when `MODE` is stubbed to `production`.
  - **Problem responses:** the request sends `Accept: application/problem+json`. Rejections carry the parsed RFC 9457 problem, including for `responseType: 'text'` requests (the 422 `ORDER_EXPORT_TOO_LARGE` case).
  - **Bodiless and blob responses:** a 204 or 202 resolves to `undefined`. A `blob` response is not validated.
  - **Flag on:** with `VITE_VALIDATE_RESPONSES=true`, a conforming `/account` response resolves.
  - **Contract mismatch:** a missing required field, or an undeclared field (strict schema, e.g. `passwordHash`), rejects with a generic envelope (`type: 'about:blank'`, `status: 0`, `CONTRACT_MISMATCH`) instead of the raw diagnostic.
  - **Faro reporting:** the full `[contract] response for GET /account does not match the OpenAPI schema` message is passed to the observability store's `captureException` (spied on).
  - **Flag off:** with `VITE_VALIDATE_RESPONSES=false`, no validation runs.
  - **Report-only (PROD):** an undeclared field is stripped and the call resolves instead of rejecting. This test is partly cut off in the visible content.

## Relationships
- `tests/support/unit/install-interceptors.ts` — `installInterceptors` is chained after the schema rows load, to attach the interceptors to the freshly imported http module.
- `tests/support/unit/msw-server.ts` — provides the shared msw `server`, whose handlers each test overrides per case.
- `tests/support/unit/account-view.ts` — `accountView()` builds a schema-valid `/account` payload for the passing case.
- `tests/unit/app/development-panel.spec.ts` — a neighbor in the graph. Nothing in the visible content shows a direct interaction.

## Notes
- The schema wiring in `loadHttp()` is required. After `vi.resetModules()` the `responseSchemaMap` holds only core rows, so without registering module schemas validation silently no-ops and the tests that expect a throw fail.
- Schema rows load lazily, so every test must await `loadHttp()` before firing a request.
- The tests return promises (`.then` chains with `resolves`/`rejects`) rather than using `async/await`.
- A contract mismatch is deliberately hidden from call sites. Callers see only the generic `CONTRACT_MISMATCH` envelope, and the detailed diagnostic goes only to observability.
