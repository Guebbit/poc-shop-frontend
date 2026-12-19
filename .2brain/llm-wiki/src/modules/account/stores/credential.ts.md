---
source: src/modules/account/stores/credential.ts
generated_at: 2026-12-19T11:10:17.041347+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/credential.ts

## Purpose
Pinia store (`useCredentialStore`) that holds what *proves* a session: an in-memory access token in `jwt` mode, or a client-side flag over the HttpOnly cookie in `cookie` mode. It also owns the refresh logic, the idle and lifetime clocks, the cross-tab broadcast, and the ways a session ends. `src/modules/account/module.ts` hands it to the shell as the single `session` credential. Who the visitor *is* (`viewer`, abilities, `isAuth`) stays in `src/infrastructure/session.ts`.

## Key elements
- **`useCredentialStore`**: the exported store (id `credential`).
- **State**
  - `accessToken`: in memory only.
  - `mode`: `jwt` or `cookie`, read from `GET /config`. Treated as `jwt` until known.
  - `lifetimes`: the "remember me" tier seconds and the staff cap, taken from the session config.
  - `cookieSession`: flag recording that a cookie session was granted.
  - `sessionEpoch`: bumped by `clearSession`. Async continuations that captured an older epoch are stale and dropped, so a late answer can't sign the visitor back in after logout.
  - `idle`: `{ timeoutMs, endsAt }` for the staff idle clock. `endsAt` is computed from receipt time plus the seconds the server reported, not from the server's timestamp.
  - `lifetimeEndsAt`: when the staff lifetime cap ends the session. Activity cannot move it.
  - `idleSignal`: a counter bumped when the session ends for inactivity.
- **Computed / helpers**
  - `hasSession`: true if there is an access token or a cookie session.
  - `rememberDays()`: the longest tier in days, rounded up.
- **Actions**
  - `setAccessToken(token, remember?)`: stores the token and applies the remember choice.
  - `startCookieSession(remember?)`: sets the cookie-mode flag and applies the remember choice.
  - `adoptSession(response, remember?)`: the single entry point for login-shaped responses (login, 2FA, re-proof, password change). It branches on mode. If `remember` is defined, it posts `{ type: 'login' }` on the `session` BroadcastChannel so other tabs re-read who they are.
  - `loadSessionMode()`: reads `loadConfig()` and sets `mode` and `lifetimes`. It always resolves, and a failed read is retried on the next call.
  - `reloadAbilities()`: single-flight re-read of `GET /account`, sent passive. It fails quietly and keeps the existing rules. It is skipped when there is no viewer.
- **Module helpers**
  - `sessionChannel`: a `BroadcastChannel('session')`, or `undefined` where unsupported.
  - `isDefinitiveAuthFailure`: true only for a 401 or 403 from refresh, read from either the raw axios error or the API envelope.
  - `applyRememberChoice`: sets or deletes the `rememberMe` cookie.
  - `SERVER_STAMP_INTERVAL_MS` (60 000): how stale the server's activity stamp may be.
- The file imports `apiRefreshToken`, `apiLogout`, `apiLogoutAll` and `apiTouchSession` from `@api`. The rest of the file (refresh, logout, `clearSession` and the clocks) is not shown here.

## Relationships
- `src/modules/account/module.ts` registers this store as the shell's `session` credential.
- `src/modules/account/components/IdleSessionDialog.vue` reacts to `idleSignal` with a toast and a redirect.
- Several account stores and files appear in its neighbor graph: `auth.ts`, `reauth.ts`, `two-factor.ts`, `deletion-restore.ts`, `profile.ts` and `session-refresh.ts`. The login-shaped flows (login, 2FA, re-proof, password change) go through `adoptSession`. The visible portion doesn't show how each neighbor uses the store.
- Specs for auth login with MFA, login restore, session and idle clock cover the store's behavior.
- Outside the neighbor graph, the store also uses `useSessionStore` from `src/infrastructure/session.ts`, plus `loadConfig`, `clearEtags` and `asPassive` from infrastructure.

## Notes
- The refresh token is an HttpOnly cookie that scripts never see. Only the access token lives in memory, so a stolen bundle yields no long-lived credential.
- The `isAuth` hint cookie is set by the backend with the same lifetime as the session cookie. This store only reads it and clears it on sign-out. The `rememberMe` cookie is the one session cookie the store writes from JS. Its `Secure` flag follows `location.protocol` so the plain-HTTP dev server still works.
- Cross-tab sync degrades silently where `BroadcastChannel` is missing.
- Until config loads, an unreachable backend never causes a cookie session to be assumed.
