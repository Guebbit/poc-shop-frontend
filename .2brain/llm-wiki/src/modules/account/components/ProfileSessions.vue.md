---
source: src/modules/account/components/ProfileSessions.vue
source_sha256: 246f628dcc55245be6b988ba586287fbb0fa2e80fd2acf30917f45f68123a5f5
context_sha256: 9e9e9d5d184e0016e4a56c669039040dbb0769b563155a548c310a5e4a5e86ff
generated_at: 2026-12-14T10:11:20.122074+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfileSessions.vue

## Purpose
Device-sessions panel for the account profile. It lists the visitor's live sign-ins as sessions, lets them revoke each one individually, and offers a "logout everywhere" button. Revoking the current session counts as a logout on the API side, so the component navigates away afterwards.

## Key elements
- **Named `<script>` block**: exports `name: 'ProfileSessions'`. `<script setup>` cannot declare a name itself, so this gives the component a stable name for devtools and `<KeepAlive>`.
- **`sessions`**: a ref taken from `useAccountSessionsStore()` via `storeToRefs`. It drives the list.
- **`fetchSessions`**: runs in `onMounted`. Its loading stays ambient and is not tied to the error alert.
- **`revokingId`**: a ref holding the id of the row currently being revoked. It drives the per-row `loading` state on the revoke button. The store's page-wide `loading` flag is deliberately not used, because it put every revoke button into a loading state whenever anything on the profile fetched.
- **`handleRevoke(sessionId, current)`**:
  - Clears the action error and calls `revokeSession(sessionId, { current })`.
  - On success it toasts `profile-page.sessions-revoked`. If the session was the current one, it pushes the `Logout` route.
  - On failure it reports the error through the shared blocking error.
  - A `finally` clears `revokingId`.
- **`handleLogoutEverywhere`**: wrapped in `singleFlight`.
  - It opens `useDialogStore().confirm(...)` with `color: 'error'`.
  - If the visitor accepts, it calls `logoutEverywhere()` from the auth store and then pushes the `Home` route.
  - Failures go to the shared blocking error. There is no success toast, since success navigates away.
- **`useBlockingError()`**: provides `message`, `report` and `clear`, exposed as `sessionsActionError`, `reportSessionsActionError` and `clearSessionsActionError`. One instance is shared by the revoke and logout-everywhere actions and is rendered above the list by `InlineErrorAlert` (`data-test="sessions-action-error"`).
- **`actionSize`**: from `useTouchFriendlySize()`. The revoke button is compact from `sm` up and larger on small screens.
- **Template**:
  - A `v-card` (`data-test="profile-sessions"`) with a title and intro.
  - A `v-list` of sessions, rendered only when `sessions.length > 0`. Each row shows:
    - the optional device name, the id, and a "current" chip;
    - started, last-used (only if `lastUsedAt` is set) and expiry times, formatted with `formatDateTime`;
    - a revoke button with an `aria-label` that differs for the current session.
  - A full-width logout-everywhere button.

## Relationships
- **`src/modules/account/stores/sessions.ts`** supplies `sessions`, `fetchSessions` and `revokeSession`.
- **`src/modules/account/stores/auth.ts`** supplies `logoutEverywhere`.
- **`src/modules/account/views/Profile.vue`** is a graph neighbor and the likely host page. The file itself only references the `profile-page.*` i18n keys.
- **`src/infrastructure/utils/logger.ts`** and **`src/modules/account/index.ts`** are listed neighbors, but this file does not import either directly.
- **`src/modules/account/tests/confirm-once.spec.ts`** and **`src/modules/account/tests/profile-sessions-last-used.spec.ts`** appear to cover the single-flight confirm and the last-used row. The `data-test` hooks (`session-last-used`, `sessions-logout-everywhere` and others) exist in the template.
- It also imports helpers outside the listed neighbors, such as `useBlockingError`, `formatDateTime`, `singleFlight`, the dialog store, `useTouchFriendlySize`, `InlineErrorAlert` and the notifications store from `@guebbit/vue-toolkit`.

## Notes
- Failures from revoking or logging out everywhere show in one inline alert above the list. This follows the same split as `products`' `ProductsList.vue`, and the list stays usable. See `docs/understand/request-flow.md`.
- The `current` flag passed to `revokeSession` is what triggers the navigation to `Logout` after a successful revoke.
- Logout-everywhere navigates to `Home`, not `Logout`.
- `singleFlight` guards the confirm flow against repeated triggers.
