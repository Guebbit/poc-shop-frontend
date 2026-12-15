---
source: src/modules/account/views/OAuthCallback.vue
source_sha256: 64207674c9322a7d65c8505d8c81c4ee34f01ff69fcbcd4ee754534d7fe568e4
context_sha256: 87a2905ca74ec48d33463013fcc8dfa86251b34cc93bcf826e62bd6981122f69
generated_at: 2026-12-14T10:35:46.184497+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/OAuthCallback.vue

## Purpose
Landing page for the OAuth redirect chain: either a sign-in, or a signed-in account connecting a provider (`?linked=<provider>`). By the time it mounts, any session has already been restored by `tryRestoreAuth` in the router's global guard. The view only decides where to go next, based on the query string the backend redirected with.

## Key elements
- **`export default { name: 'OAuthCallbackPage' }`**: a separate plain `<script>` block that gives the SFC a stable name for devtools and `<KeepAlive>`, because `<script setup>` cannot declare one.
- **`errorMessage`** (computed): reads `?error=<code>`. Codes in `OAUTH_CALLBACK_ERRORS` map to `oauth.callback-page.error-<code>`. Unknown codes fall back to `provider_error`. It is `undefined` when there is no error.
- **`isMethodSummaryList`**: type guard for `TwoFactorMethodSummary[]`. It checks only `method` (string) and `delivers` (boolean).
- **`oauthChallenge`** (computed): requires `mfaRequired=1`, a string `expiresAt` and a JSON `methods` list (parsed with `parseJsonSafe`). It optionally carries `defaultMethod`. It is `undefined` if anything is missing or malformed.
- **`oauthDeletion`** (computed): requires `deletionPending=1` and string `purgeAt` and `expiresAt`. Otherwise it is `undefined`.
- **`onMounted` routing**, in this order:
  1. If there is an error, do nothing and leave the error card up.
  2. If `?linked` is a string, toast `oauth.callback-page.linked` using `providerLabel(...)`, then call `redirectAfterLogin()`.
  3. If `oauthDeletion` is set, call `useAccountDeletionRestoreStore().beginOAuth(...)` and push to `AccountRestoreChallenge`.
  4. If `oauthChallenge` is set, call `useAccountTwoFactorStore().beginOAuthChallenge(...)` and push to `TwoFactorChallenge`.
  5. Otherwise call `redirectAfterLogin()`.
- **Template**: on error, a `v-card` with the message and a `RouterLink` back to `Login`. Otherwise a centered `v-progress-circular` spinner.

## Relationships
- `src/modules/account/composables/use-post-login-redirect.ts`: supplies `redirectAfterLogin`, used for plain success and for the `linked` case. It applies the same `?continue=` handling and saved-locale preference as the password login step.
- `src/modules/account/stores/oauth-providers.ts`: supplies `OAUTH_CALLBACK_ERRORS` (the known error codes) and `providerLabel` (the display name in the "linked" toast).
- `src/modules/account/stores/two-factor.ts`: `beginOAuthChallenge` receives the 2FA metadata before navigating to `TwoFactorChallenge`.
- `src/modules/account/stores/deletion-restore.ts`: `beginOAuth` receives the `purgeAt`/`expiresAt` dates before navigating to `AccountRestoreChallenge`.
- `src/modules/account/tests/oauth-callback-view.spec.ts`: the spec for this view.

## Notes
- The 2FA challenge token and the deletion claim check never appear in the URL. Both travel in httpOnly cookies that only the backend reads. The query carries only display metadata and dates.
- The query strings are written by the paired backend (`oauthFrontendMfaCallbackUrl` and `oauthFrontendDeletionCallbackUrl`, per the source comments).
- A malformed `methods` or missing dates are treated as "no challenge" or "no offer", so the view falls through to the plain-success redirect instead of showing an error.
- The deletion check runs before the 2FA check, so if both sets of params were present the deletion restore wins.
- Both `router.push` calls forward `?continue=` through `routerLinkI18n`. The navigation promises are deliberately not awaited (`void`), since failures are reported via `router.onError`.
