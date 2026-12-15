---
source: src/modules/account/stores/credential.ts
source_sha256: 0a445efe0974192d28ffdac0bf36cf82b65caae55a82edabb3af5b2fe58c8b79
context_sha256: 7efa91356cc777765968caf5039e30743db39ff9bdcf53e06cf3ca9ca5aad476
generated_at: 2026-12-14T10:16:04.091941+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/credential.ts

## Purpose
Pinia store (`useCredentialStore`) that holds what *proves* a session: an in-memory access token in `jwt` mode, or a boolean flag over the HttpOnly cookie in `cookie` mode. It also owns token refresh, the staff idle and lifetime clocks, cross-tab broadcast, and the ways a session ends. `src/modules/account/module.ts` hands it to the shell as the single `session` credential. Who the visitor *is* (`viewer`, abilities, `isAuth`) stays in `src/infrastructure/session.ts`.

## Key elements
- **`useCredentialStore`**: the exported Pinia store (id `credential`).
- **`accessToken`**: in-memory token only. The refresh token is an HttpOnly cookie the script never sees.
- **`mode`**: `jwt` or `cookie`, read once from `GET /config`. It is `undefined` until loaded and is treated as `jwt` until then.
- **`lifetimes`**: per-tier session lifetimes and the staff cap, taken from the config. `rememberDays()` derives the longest "remember me" tier in days.
- **`cookieSession`**: the client's own record that a `cookie`-mode session was granted.
- **`hasSession`**: computed; true if there is an access token or a cookie session.
- **`sessionEpoch`**: bumped by `clearSession`. Refreshes and viewer reads started earlier compare against it and drop stale results, so a late answer can't silently sign the visitor back in.
- **`idle`** (`timeoutMs`, `endsAt`) and **`lifetimeEndsAt`**: staff clocks, computed on the client's clock as receipt time plus the server's remaining seconds. Both are `undefined` for customers.
- **`idleSignal`**: counter bumped when the session ends for inactivity. `IdleSessionDialog.vue` reacts to it.
- **`setAccessToken(token, remember)`**: stores the token and applies the remember choice.
- **`startCookieSession(remember)`**: the `cookie`-mode counterpart.
- **`adoptSession(response, remember)`**: the single entry point for login-shaped responses (login, 2FA, re-proof, password change). It picks the mode-appropriate path and broadcasts `{ type: 'login' }` to other tabs when `remember` is defined.
- **`loadSessionMode()`**: reads `loadConfig()`, always resolves, and retries on a later call if the read failed.
- **`reloadAbilities()`**: single-flight `GET /account` re-read of the rules (for example after a 403). It does not touch the viewer, is sent passive, fails quietly, and is skipped when there is no viewer.
- Module-level helpers:
  - `sessionChannel`: a `BroadcastChannel('session')`, or `undefined` where unsupported.
  - `isDefinitiveAuthFailure`: true only for 401/403 from refresh, not for network errors, timeouts or 5xx.
  - `applyRememberChoice`: sets or deletes the JS-written `rememberMe` cookie.
  - `SERVER_STAMP_INTERVAL_MS` (60 s): how stale the server's activity stamp may be.

The file imports `apiRefreshToken`, `apiLogout`, `apiLogoutAll`, `apiTouchSession`, `clearEtags` and `asPassive`. The visible part of the file does not show how they are used.

## Relationships
- **`src/modules/account/module.ts`**: registers this store as the shell's `session` credential.
- **`src/modules/account/components/IdleSessionDialog.vue`**: consumes `idleSignal`.
- **Other account stores and files** (`auth.ts`, `reauth.ts`, `two-factor.ts`, `profile.ts`, `deletion-restore.ts`, `session-refresh.ts`): listed as graph neighbors. The visible part of the file doesn't show how they interact with it. `adoptSession`'s doc names login, 2FA, re-proof and password change as callers.
- **Specs** (`auth-session`, `auth-login-mfa`, `auth-login-restore`, `idle-clock`, `account-storage-rows`): listed as graph neighbors that cover this store's behavior.

## Notes
- **Cookies**: the `isAuth` hint cookie is set and expired by the backend. This store only reads it, to decide whether a restore is worth attempting, and clears it on sign-out. `rememberMe` is the one cookie written from JS. Its `Secure` flag follows `location.protocol`, so the local HTTP dev server still works.
- **`remember` argument**: `true` or `false` is a login's explicit choice, and `undefined` (silent refresh, re-proof) keeps the existing marker.
- **Cross-tab sync**: it degrades quietly without `BroadcastChannel`.
- **Config failures**: an unreachable backend never invents a cookie session.
