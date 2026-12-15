---
source: src/modules/account/session-refresh.ts
source_sha256: 96cb3d885f14a2dc0d97de8b4f275d9f968b64f1300df8d04552123d108a35b3
context_sha256: 91a71da409d31069b6c200be3a660bb8aff38c9bc93cf840c3ab765409c27f9f
generated_at: 2026-12-14T10:15:23.853990+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/session-refresh.ts

## Purpose
Implements the account module's answer to a 401 response. On a 401 outside the excluded auth endpoints, it renews the token once and replays the original request once. When the session has ended, it replays the request once without the dead token, so a public page does not show an error to someone who is now a guest. It also reloads abilities after a 403. It decides WHEN to refresh and what to do with the result. The refresh attempt itself belongs to the credential store.

## Key elements
- `onUnauthorized(error, body)` (the only export): the interceptor handler. Branches, in order:
  1. A 401 for an asker who has left (`hasAskerLeft`) while a session exists is rejected via `onResponseReject`.
  2. An idle refusal (`SESSION_IDLE`) calls `credential.signalIdle()`, then replays as a guest.
  3. A 401 on a request that is not already `_refreshed` and not a no-refresh route:
     - In `cookie` mode, it ends the session via `endCookieSession`.
     - If the request's sent `Authorization` differs from the current `Bearer <accessToken>` (a late 401), it replays with `_refreshed: true` and does not refresh again. With no session left, it replays as a guest.
     - Otherwise it calls `credential.refreshToken()`. A failed refresh with no session left replays as a guest. A failed refresh with the session intact, or a request whose asker has left, is rejected. A successful refresh replays the request.
  4. A 403 while `useSessionStore().isAuth` is true, on any request other than `GET /account`, fires `credential.reloadAbilities()` without awaiting it. The error is then rejected.
- `replayAsGuest(error, originalRequest)`: deletes `Authorization` from a copy of the headers and replays through `instance.request` with `_refreshed: true`. It does nothing if the request was already replayed or carried no token.
- `endCookieSession(error)`: calls `credential.signalExpired()` if a session exists, then rejects.
- `isIdleRefusal`: true for a 401 whose first API error code is `ERROR_CODES.SESSION_IDLE`.
- `shouldSkipRefresh(url, method)`: matches the request against `ROUTES` entries flagged `noRefresh` (the contract's `x-no-refresh`), by method and path pattern.
- `isAccountRead`: true for `GET /account`, which is excluded from the 403 abilities reload.

## Relationships
- `src/modules/account/stores/credential.ts`: `useCredentialStore` supplies `hasSession`, `mode`, `accessToken`, `refreshToken()`, `signalIdle()`, `signalExpired()` and `reloadAbilities()`. The store owns the single-flight, epoch-guarded refresh and ends the session on a definitive 401/403 from the refresh endpoint. This file only decides what to do with the outcome.
- `src/modules/account/module.ts`: not imported here. The module docblock describes this handler as the account's 401 handler, so the module presumably registers it. That wiring is not visible in this file.
- Shared infrastructure: `instance` for replays, `onResponseReject` and `hasAskerLeft` from the HTTP interceptors, `getFirstApiError`, `toPathname`, `useSessionStore` (`isAuth`), and `ROUTES`/`ERROR_CODES` from `@api`.

## Notes
- `_refreshed` is the loop guard against repeated refreshes or replays. It does not block the separate step-up flow, which has its own `_steppedUp` guard. A request may be refreshed once and stepped up once.
- Guest replay is skipped when the request had no `Authorization` header, because being a guest was never the reason for the refusal.
- A request that sent no token still goes through the refresh path, so calls made before the session restore finished are rescued.
- The `hasAskerLeft` check applies only when `credential.hasSession` is true, so the guest replay of an already-ended session is not blocked.
- The "session expired" and "session ended for inactivity" notices belong to the credential store and are shown once per ending.
- In `cookie` mode, `POST /account/refresh` is a 404, so no refresh is attempted and the request is not replayed.
