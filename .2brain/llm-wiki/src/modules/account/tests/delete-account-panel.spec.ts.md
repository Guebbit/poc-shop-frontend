---
source: src/modules/account/tests/delete-account-panel.spec.ts
source_sha256: 4f6236eac824ae3ecb911749406dba6b4b424f4d330e5c9c8761fdf9c3a66b97
context_sha256: 692b25858ae63ba997fb697fe12a9e413f5ff52daf43d3478abe122c7c91dbee
generated_at: 2026-12-19T11:11:59.858941+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/delete-account-panel.spec.ts

## Purpose
Vitest spec for the `ProfileDeleteAccount` panel. It checks two outcomes of requesting account deletion. If the API accepts, the visitor is sent Home and a toast names the erasure date. If the API refuses, the panel doesn't navigate and shows the API's own error sentence next to the button.

## Key elements
- **`addMessage` mock**: created with `vi.hoisted`. `vi.mock('@guebbit/vue-toolkit')` keeps the real exports but replaces `useNotificationsStore` with `() => ({ addMessage })`, so toasts can be asserted.
- **`wireModulesIntoCore()`**: called at module level before the tests.
- **`beforeEach`**: sets a fresh active Pinia and awaits `loadLocale('en')`.
- **`router`**: a bare memory-history router with no routes. A refusal never navigates, so the panel only needs a router to exist.
- **Accepted-request test** ("goes Home and names the erasure date"):
  - `useDialogStore().confirm` resolves `true`.
  - `requestAccountDelete` resolves `{ requestedAt, purgeAt }`.
  - `router.push` is spied on and mocked.
  - After clicking the button, it expects `push` to be called exactly once with an object containing `name: 'Home'`.
  - It expects `addMessage` to be called with a string containing `2026` and a string matching a `H:MM` time pattern.
- **Refused-request test** ("shows the refusal sentence in place of the success toast"):
  - `confirm` resolves `true`.
  - `requestAccountDelete` rejects with `{ status: 500, errors: [{ code: 'INTERNAL_SERVER_ERROR', message: 'Something went wrong, try again later.' }] }`.
  - It expects `[data-test=profile-delete-account-error]` to contain that message.

## Relationships
- **`src/modules/account/components/ProfileDeleteAccount.vue`**: the component under test. It is mounted with the router, `vuetify` and `i18n` plugins, and its single `button` is clicked.
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore().requestAccountDelete` is spied on so the tests control the API outcome.
- **`tests/support/unit/wire-modules.ts`**: supplies `wireModulesIntoCore`, which sets up the module wiring the component needs.
- Also uses the dialog store, `i18n`/`loadLocale` and `vuetify` through `@/` aliases.

## Notes
- The dialog confirmation is stubbed to `true` in both tests, so the cancel path isn't covered here.
- The success test doesn't assert the exact date text. It only checks for the year `2026` and a time-like pattern in the toast.
- `router` is shared across both tests. The first test mocks `router.push` with `vi.spyOn`, and there's no explicit restore in this file.
- The refusal test doesn't assert that `addMessage` was not called or that no navigation happened. It only checks the in-panel error text.
