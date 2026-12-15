---
source: src/modules/account/tests/account-storage-rows.spec.ts
source_sha256: 4178c8285be94588ebce94417259f260912903930ffb394895bce150a9160a8d
context_sha256: 528738d46e450bb9e2c9bd272be812b58f23a59239b59d025e5b80759a37cc11
generated_at: 2026-12-14T10:18:34.547713+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/account-storage-rows.spec.ts

## Purpose
Vitest spec for the `AccountStorageRows` component, which renders the cookies-and-storage rows owned by the `account` module: what keeps a visitor signed in and the OAuth hand-off keys. It checks that the "remember me" rows print lifetimes stated by the server config rather than hard-coded numbers.

## Key elements
- **`vue-i18n` mock** — replaces `useI18n` with a `t` that returns the key, followed by `JSON.stringify(parameters)` when parameters are given. Assertions therefore match on `key {"json":"params"}` strings.
- **`mountRows()`** — helper that spies on `useCredentialStore().loadSessionMode` (mocked to resolve `undefined`) and mounts `AccountStorageRows` with the `vuetify` plugin from `@/ui/vuetify`.
- **`beforeEach`** — sets a fresh Pinia via `setActivePinia(createPinia())`.
- **Test: session tier** — sets `lifetimes` on the credential store (`lifetimeSeconds` short/medium/long = 86,400 / 604,800 / 1,209,600; `staffLifetimeSeconds` = 7200). It expects the `session` row to contain `lifetimeStaff {"days":14,"hours":2}` and the `rememberMe` row to contain `rememberMe.lifetime {"days":14}`.
- **Test: before config answers** — with no lifetimes set, the `rememberMe` row shows `—`.
- **Test: row inventory** — `isAuth` and `oauthState` rows exist, and `guestCart` does not.

Rows are located via `[data-test="storage-row-<name>"]` selectors.

## Relationships
- **`src/modules/account/components/AccountStorageRows.vue`** — the component under test. The spec relies on its `data-test` row ids (`session`, `rememberMe`, `isAuth`, `oauthState`, `guestCart`) and its i18n keys.
- **`src/modules/account/stores/credential.ts`** — `useCredentialStore` supplies the `lifetimes` state that the component reads. The spec writes `lifetimes` directly and stubs `loadSessionMode`, so the store's own config fetch isn't exercised here.

## Notes
- The `loadSessionMode` stub is installed before mount, so the component's load call can't overwrite the lifetimes the test sets.
- The cart exclusion is deliberate: the rows listed belong to `account`, and guest-cart storage is not among them.
- The component is mounted without a wrapping table, as the in-file comment notes.
