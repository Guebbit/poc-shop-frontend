---
source: src/infrastructure/http/client.ts
source_sha256: 13dd4b68a472b6b97a2b4344321f92fad76edac89d806e004eb890e1eba70de9
context_sha256: e7f945348d21bfdf513df5e6fc51e1cb0c45e51150ebeb8a474fbaf59b1170b8
generated_at: 2026-12-14T09:57:01.046386+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/client.ts

## Purpose
Defines the single shared axios instance that every generated API client goes through. It is deliberately the leaf of the http tier: configured but inert, with no interceptors and no imports from this app, so importing it can never re-enter `index.ts` during module evaluation.

## Key elements
- `instance`: the exported axios instance, created with:
  - `Accept: application/json, application/problem+json` and a JSON `Content-Type` (success is JSON, refusals are RFC 9457 problem documents).
  - `withCredentials: true`, which carries the httpOnly refresh cookie so the refresh flow works without the token being readable from JS.
  - `paramsSerializer: { indexes: null }`, which repeats array params (`?id=a&id=b`) instead of axios' default `id[]=a`. This matches the OpenAPI `style: form, explode: true` contract and what the backend accepts.
  - `timeout`: parsed from `runtimeValue('AXIOS_TIMEOUT')`, then `VITE_AXIOS_TIMEOUT`, then a default of `10000` ms.
- `instance.defaults.baseURL`: set from `readApiUrl()`. It prefixes every relative call, and absolute URLs ignore it.

## Relationships
- Imports `readApiUrl` and `runtimeValue` from `@/infrastructure/runtime-config` for the base URL and timeout.
- `index.ts` wires the interceptors onto this instance. The module doc comment says so, and it is the reason this file stays dependency-free.
- `install.ts`, `keepalive.ts` and `step-up.ts` are neighbors in the same http tier. This file's content shows no direct interaction with them.

## Notes
- `baseURL` is read once, at module load. The e2e shard runner sets `window.__APP_CONFIG.API_URL` before the app boots (via the `visit` overwrite in `tests/support/e2e/commands.ts`), so each shard can use its own demo backend from one built bundle. Outside e2e, a container's own `config.js` takes precedence in the same way.
- Do not add imports of app modules here. That would break the leaf guarantee and risk circular evaluation with `index.ts`.
