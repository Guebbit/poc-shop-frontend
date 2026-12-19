---
source: src/modules/account/tests/profile-connected-accounts.spec.ts
<<<<<<< HEAD
source_sha256: 01d8040f2d7bf7cc886d892cf07032b93ff3b2931b2277bfdbcee5408a3fdf52
context_sha256: 5a60fc79a927889955078c8344d5d2619cf3946a65e2fbcb2fb97ed4e00a8087
generated_at: 2026-12-14T10:27:29.955335+00:00
=======
generated_at: 2026-12-19T06:15:51.799085+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-connected-accounts.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit spec for the `ProfileConnectedAccounts` component, the profile panel listing linked OAuth providers. It covers the list and empty state, the confirm-then-remove flow, and the "connect a provider" flow. The stores are mocked, so only the component's behavior is tested.

## Key elements
- **`unlinkProvider` / `startLink`**: `vi.fn()` mocks for the store's removal action and for `startProviderLink`, which resolves to the consent URL.
- **`links` / `offered`**: mutable module-level state. They are what the mocked links store and providers store currently return, and tests set them before mounting.
- **`vi.mock('../stores/oauth-links.ts')`**: replaces `useAccountOAuthLinksStore` (with `links`, `fetchLinks`, `unlinkProvider`) and `startProviderLink`.
- **`vi.mock('../stores/oauth-providers.ts')`**: keeps the original exports and overrides `useAccountOAuthProvidersStore` to return `{ providers: offered, fetchProviders }`.
- **`vi.mock('pinia')`**: makes `storeToRefs` an identity function, because the mocked stores are plain objects rather than real Pinia stores.
- **`mountPanel()`**: mounts the component with `createPinia()`, `vuetify` and `i18n`.
- **`beforeEach`**: clears mocks, resets `links` to one GitHub entry and `offered` to `[]`, and awaits `loadLocale('en')`.
- **`describe('ProfileConnectedAccounts')`** tests:
  - The GitHub row is labeled "GitHub".
  - An empty list shows `connected-empty`.
  - Declining the confirm dialog does not call `unlinkProvider`.
  - Accepting it calls `unlinkProvider('github')`.
  - Two rapid clicks produce a single `confirm` call and a single `unlinkProvider` call.
- **`describe('… — connecting a provider')`** tests:
  - Only offered providers that are not already linked get a connect button. The test expects no GitHub button and a "Connect Google" button.
  - Clicking connect calls `startLink('google', { continueTo: '/en/profile', locale: 'en' })`, then `location.assign` with the returned URL.
  - A rejected request shows the server's error message in `connected-action-error` and does not navigate.

## Relationships
- **`src/modules/account/components/ProfileConnectedAccounts.vue`**: the component under test. It is found through `data-test` hooks: `connected-item`, `connected-empty`, `connected-remove`, `connected-connect-<provider>` and `connected-action-error`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at import time, before the mocks are used, to wire modules into the core app.

## Notes
- `confirm` is spied on after mounting, via `vi.spyOn(useDialogStore(), 'confirm')`.
- The connect tests stub `location` with `vi.stubGlobal` and restore it with `vi.unstubAllGlobals()` at the end of each test. If an assertion fails first, the restore is skipped.
- The mocked store is not reactive, so tests set `links` and `offered` before calling `mountPanel()`.
=======
Vitest unit spec for the `ProfileConnectedAccounts` panel. It covers the list of linked providers (label and date), the empty state, confirmed removal, and connecting a new provider through a server-issued consent URL.

## Key elements
- **Mocked stores**: `vi.mock` replaces `src/modules/account/stores/oauth-links.ts` and `src/modules/account/stores/oauth-providers.ts`.
  - `useAccountOAuthLinksStore` returns a plain object with `links`, `fetchLinks` and `unlinkProvider`.
  - `startProviderLink` forwards to the `startLink` spy.
  - `useAccountOAuthProvidersStore` returns `providers` and `fetchProviders`. The rest of the real module is kept via `importOriginal`.
- **Mocked `pinia`**: `storeToRefs` is replaced with an identity function, because the mocked stores are plain objects and not real Pinia stores.
- **Test state**: `unlinkProvider` and `startLink` are `vi.fn()` spies. `links` and `offered` are mutable module variables that the mocks read.
- **`mountPanel()`**: mounts the component with `createPinia()`, `vuetify` and `i18n`.
- **`beforeEach`**: clears the mocks. It then resets `links` to one GitHub link (`connectedAt: '2026-01-01T00:00:00.000Z'`) and `offered` to `[]`, and loads the `en` locale.
- **`ProfileConnectedAccounts` tests**:
  - Each provider is labelled the way the login buttons do (`GitHub`).
  - An empty list shows `connected-empty`.
  - Declining the confirmation does not call `unlinkProvider`.
  - Accepting it calls `unlinkProvider('github')`.
  - Two clicks before the first answer give one `confirm` call and one unlink.
- **`ProfileConnectedAccounts — connecting a provider` tests**:
  - Only offered providers that are not already connected get a button. With `['google', 'github']` offered and GitHub linked, only `Connect Google` appears.
  - Clicking connect calls `startLink('google', { continueTo: '/en/profile', locale: 'en' })`. It then calls `location.assign` with the returned URL.
  - If `startLink` rejects with an error carrying `errors[].message`, the page does not navigate. The message appears in `connected-action-error`.

## Relationships
- **`src/modules/account/components/ProfileConnectedAccounts.vue`**: the component under test. The spec drives it through its `data-test` hooks: `connected-item`, `connected-empty`, `connected-remove`, `connected-connect-<provider>` and `connected-action-error`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at import time, before the mocks and tests.

## Notes
- Removal is gated by the dialog store's `confirm` (`useDialogStore` from `@/ui/dialog.ts`). Each test spies on it and sets the result it needs.
- The connect tests stub `location` with `vi.stubGlobal` and call `vi.unstubAllGlobals()` at the end of the test body. If an assertion fails first, the stub is not removed.
- The `links` and `offered` values are read when the mocked store factory is called. Tests therefore set them before calling `mountPanel()`.
- The spec also uses `i18n` and `loadLocale` from `@/i18n`, and `vuetify` from `@/ui/vuetify`.
>>>>>>> core
