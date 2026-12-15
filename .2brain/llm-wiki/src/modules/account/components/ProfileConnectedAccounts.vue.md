---
source: src/modules/account/components/ProfileConnectedAccounts.vue
source_sha256: f014b05b55ce36c959e3002cda2982aba968f828ab342dbb9bf7896648c95ca8
context_sha256: 937a6f222a18e8b181156183c84f378e9c1455a29c6a0c110096342bb5a7b69d
generated_at: 2026-12-14T10:09:58.377418+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfileConnectedAccounts.vue

## Purpose
Vue SFC panel on the profile page that lists the OAuth sign-in providers (e.g. Google, GitHub) linked to the current account. It lets the user remove a link after a confirmation and connect providers that the deployment offers but the account hasn't linked yet. The panel never asks for a password. Sensitive actions rely on the server's shared step-up challenge, which the interceptor's prompt handles.

## Key elements
- **Named component block**: a plain `<script>` exporting `name: 'ProfileConnectedAccounts'`, for devtools and `<KeepAlive>`. `<script setup>` can't declare a name.
- **`links`**: refs from `useAccountOAuthLinksStore()` (via `storeToRefs`), holding the connected providers. Each has `provider` and `connectedAt`.
- **`offeredProviders` / `connectable`**: `offeredProviders` comes from `useAccountOAuthProvidersStore()`. `connectable` is a computed list of the offered providers that aren't in `links`.
- **`handleRemove(provider)`**: wrapped in `singleFlight`.
  - Opens a confirm dialog via `useDialogStore().confirm` (error colour).
  - If accepted, sets `removing`, clears the error, and calls `unlinkProvider`.
  - On success it toasts `profile-page.connected-removed`. On failure it calls `reportActionError`.
- **`handleConnect(provider)`**: sets `connecting` and calls `startProviderLink(provider, { continueTo: location.pathname, locale })`. It then redirects the browser with `location.assign(authorizeUrl)`. On failure it reports the error and resets `connecting`.
- **`removing` / `connecting`**: per-provider refs, so only the relevant button shows a spinner.
- **`actionError`, `reportActionError`, `clearActionError`**: from `useBlockingError()`. The error is shown in `InlineErrorAlert` above the list while the list stays usable.
- **`onMounted`**: fires `fetchProviders()` without awaiting it and returns `fetchLinks()`.
- **Template**: a `v-card` with a title, intro text, the error alert, and either the list or an empty message. The list shows a label and a "connected since" date (`formatDateTime`) per row, plus a remove button. Below it are tonal connect buttons for `connectable`.
- **`data-test` hooks**: `profile-connected-accounts`, `connected-action-error`, `connected-list`, `connected-item`, `connected-remove`, `connected-empty`, `connected-connect-<provider>`.

## Relationships
- **`src/modules/account/stores/oauth-links.ts`**: provides `useAccountOAuthLinksStore` (`links`, `fetchLinks`, `unlinkProvider`) and the `startProviderLink` helper.
- **`src/modules/account/stores/oauth-providers.ts`**: provides `useAccountOAuthProvidersStore` (`providers`, `fetchProviders`) and `providerLabel`, which turns a registry key into a display name.
- **`src/modules/account/views/Profile.vue`**: the profile view that hosts this panel.
- **`src/modules/account/tests/profile-connected-accounts.spec.ts`**: tests for this component. The `data-test` attributes are presumably their selectors.
- **`src/modules/account/index.ts`**: the module entry point.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbour, but this file doesn't use it directly.
- **Other imports (not graph neighbours)**: `useBlockingError`, `formatDateTime`, `singleFlight`, `useDialogStore`, `InlineErrorAlert`, and `useNotificationsStore` from `@guebbit/vue-toolkit` for toasts.

## Notes
- There is deliberately no "last sign-in method" guard. The module comment says forgot-password recovers an account left with no methods, by the backend's decision.
- Both remove and connect need a fresh session. A stale session is answered by the server's step-up challenge, which the shared interceptor prompt handles, not this component.
- `handleConnect` leaves the SPA. After consent the user returns through the OAuth callback with the provider linked. `connecting` is only reset on failure.
- `fetchProviders()` is intentionally not awaited and carries an ESLint disable. Per the comment, it falls back to the providers already held.
- In the file, `connectable` is declared before `links` is destructured. It only reads `links` lazily inside the computed, so this works.
