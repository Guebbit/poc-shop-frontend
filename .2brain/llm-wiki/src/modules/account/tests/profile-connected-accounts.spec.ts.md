---
source: src/modules/account/tests/profile-connected-accounts.spec.ts
generated_at: 2026-12-19T11:14:17.049869+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-connected-accounts.spec.ts

## Purpose
Vitest spec for the `ProfileConnectedAccounts` panel. It checks the list of linked providers, the empty state, removal behind a confirmation dialog, and connecting a new provider through a server-issued consent URL. The stores are mocked, so only the component's behavior is exercised.

## Key elements
- **`unlinkProvider` / `startLink`**: `vi.fn()` mocks for the store's removal action and for `startProviderLink`, which resolves to the consent URL.
- **`links` / `offered`**: mutable module-level state that the mocked stores return. Each test sets them before mounting.
- **`vi.mock('../stores/oauth-links.ts')`**: replaces `useAccountOAuthLinksStore` with a plain object (`links`, `fetchLinks`, `unlinkProvider`) and replaces `startProviderLink`.
- **`vi.mock('../stores/oauth-providers.ts')`**: keeps the original module exports and overrides `useAccountOAuthProvidersStore` to return `{ providers: offered, fetchProviders }`.
- **`vi.mock('pinia')`**: makes `storeToRefs` an identity function, because the mocked stores are plain objects and not real Pinia stores.
- **`mountPanel()`**: mounts the component with `createPinia()`, `vuetify` and `i18n`.
- **`beforeEach`**: clears mocks, resets `links` to a single `github` entry, empties `offered`, and awaits `loadLocale('en')`.

Tests in `describe('ProfileConnectedAccounts')`:
- The provider label renders as "GitHub", matching the login buttons.
- An empty `links` shows `connected-empty`.
- Declining the `useDialogStore().confirm` dialog does not call `unlinkProvider`.
- Accepting the dialog calls `unlinkProvider('github')`.
- Two clicks before the first answer produce one `confirm` call and one `unlinkProvider` call.

Tests in `describe('… — connecting a provider')`:
- Only offered providers that aren't already linked get a connect button. With `offered = ['google', 'github']` and `github` linked, only "Connect Google" appears.
- Clicking connect calls `startLink('google', { continueTo: '/en/profile', locale: 'en' })`, then calls `location.assign` with the returned URL.
- When `startLink` rejects with a 404 error, the message "No such provider." shows in `connected-action-error` and `location.assign` is not called.

## Relationships
- **`src/modules/account/components/ProfileConnectedAccounts.vue`**: the component under test. It is found through its `data-test` hooks: `connected-item`, `connected-empty`, `connected-remove`, `connected-connect-<provider>` and `connected-action-error`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at module load, before the mocks are used. The spec doesn't show what it does internally.

## Notes
- `location` is replaced with `vi.stubGlobal('location', { pathname, assign })` in the two connect tests that need it. `vi.unstubAllGlobals()` is called at the end of the test body, so a failed assertion skips it and the stub leaks into later tests.
- The `confirm` spy is attached after mounting, with `vi.spyOn(useDialogStore(), 'confirm')`, where `useDialogStore` comes from `@/ui/dialog.ts`.
- Some tests return promise chains and others use `async`/`await`. Both styles are used for the same kind of assertion.
