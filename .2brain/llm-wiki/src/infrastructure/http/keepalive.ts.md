---
source: src/infrastructure/http/keepalive.ts
generated_at: 2026-12-19T11:02:40.796834+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/keepalive.ts

## Purpose
Sends one last JSON write from a page that is being unloaded. The generated client uses axios, and its XHR requests are canceled when the page goes away. `fetch` with `keepalive: true` can still complete after `pagehide`. `sendBeacon` is not an option because it only does POST and can't carry the bearer header.

## Key elements
- `sendKeepalive(method, path, body): void` is the only export.
  - `method` is `'PUT' | 'PATCH' | 'POST'`.
  - `path` is the API path after the base URL, with a leading slash.
  - `body` is JSON-stringified.
  - It is fire and forget: it returns nothing, and `.catch(() => undefined)` swallows any failure.
  - If the session store's `hasSession` is false, it returns without sending anything. A signed-out request would get a certain 401.
  - It builds these headers: `Content-Type: application/json`, `Accept: application/json, application/problem+json`, and `Accept-Language` from `getCurrentLocale()`.
  - It then calls `sessionCredential()?.authorize(headers)` to add auth to those headers.
  - It calls `fetch` with `keepalive: true` and `credentials: 'include'`.

## Relationships
- `src/infrastructure/http/client.ts`: this file imports `instance` (the axios instance) only to read `instance.defaults.baseURL`. The request URL is `baseURL ?? ''` plus `path`. The request itself bypasses axios.

## Notes
- A failed request is dropped on purpose. Nobody is left to read the response, and the next visit reads the server's own state.
- In `cookie` mode there is no token to add. `credentials: 'include'` sends the session cookie.
- Browsers cap a keepalive request body at 64 KiB. The file's comment says this is far above the size of a quantity.
- The function doesn't use axios interceptors or the generated client. Any behavior those add isn't applied here.
- Besides `client.ts`, it also depends on `useSessionStore` and `sessionCredential` from `@/infrastructure/session.ts` and on `getCurrentLocale` from `@/i18n`.
