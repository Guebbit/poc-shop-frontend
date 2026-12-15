---
source: src/infrastructure/http/keepalive.ts
generated_at: 2026-12-14T09:58:40.563061+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/keepalive.ts

## Purpose
Provides a way to send one last JSON write while a page is being unloaded. The generated API client uses axios over XHR, which is canceled when the page goes away. `fetch` with `keepalive: true` can still complete after `pagehide`. `sendBeacon` is not an option because it only POSTs and cannot carry the bearer header.

## Key elements
- `sendKeepalive(method, path, body): void` is the only export. It sends a fire-and-forget JSON request.
  - `method` is `'PUT' | 'PATCH' | 'POST'`.
  - `path` is the API path after the base URL, with the leading slash.
  - `body` is serialized with `JSON.stringify`.
  - It returns nothing, and any fetch rejection is swallowed with `.catch(() => undefined)`.
  - If the session store's `hasSession` is false, it returns without sending anything, because that request would certainly get a 401.
  - Headers are `Content-Type: application/json`, `Accept: application/json, application/problem+json`, and `Accept-Language` from `getCurrentLocale()`. `sessionCredential()?.authorize(headers)` then adds the credential.
  - The `fetch` call uses `keepalive: true` and `credentials: 'include'`.

## Relationships
- `src/infrastructure/http/client.ts`: imports `instance` (the axios instance) from it and uses only `instance.defaults.baseURL` (falling back to `''`) to build the request URL. This keeps the keepalive request on the same base as normal client calls. The request itself bypasses axios.

## Notes
- Failures are dropped on purpose. Nobody is left to read the response, and the next visit reads the server's own state.
- Browsers cap `keepalive` request bodies at 64 KiB. The file's comment says this is far above the size of a quantity.
- In `cookie` mode there is no token to add. `credentials: 'include'` carries the session cookie.
- Because the request bypasses axios, any axios interceptors do not apply. Headers are set by hand here.
