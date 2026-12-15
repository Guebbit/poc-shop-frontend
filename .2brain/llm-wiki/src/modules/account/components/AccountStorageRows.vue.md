---
source: src/modules/account/components/AccountStorageRows.vue
generated_at: 2026-12-14T10:07:52.706918+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/AccountStorageRows.vue

## Purpose
A Vue single-file component that renders the account module's cookies-and-storage rows as one `<tbody>`. It covers what keeps a visitor signed in (`session`, `isAuth`, `rememberMe`, the device marker) and the OAuth hand-off keys. It is contributed to the `privacy-storage` slot, so a build without the `account` module lists none of these rows.

## Key elements
- `items`: `BROWSER_STORAGE_ITEMS` filtered to entries whose `owner` is `'account'` or `'backend'`. The `'backend'` entries are the session and sign-in cookies the backend sets.
- `lifetimes`: a ref taken from `useCredentialStore()` via `storeToRefs`. It holds the deployment's stated session lifetimes.
- `onMounted` hook: calls `loadSessionMode()` on the credential store. The call is fire-and-forget (`void`) and the lint rule is disabled for it, because `loadSessionMode` never rejects. A failed read is dropped and retried, and the lifetimes stay blank.
- `lifetimeOf(item)`: returns the text for a row's lifetime cell.
  - It returns `undefined` for any row other than `session` or `rememberMe`, so those rows keep their own text.
  - It returns `'—'` until `lifetimes` has loaded.
  - Otherwise it computes `days` as `ceil(lifetimeSeconds.long / 86400)`.
  - For `session`, when `staffLifetimeSeconds` is defined, it uses the i18n key `browser-storage.rows.session.lifetimeStaff` with `days` and `hours` (`ceil(staffSeconds / 3600)`).
  - In every other case it uses `browser-storage.rows.<id>.lifetime` with `days`.
- Template: a `<tbody>` with one `BrowserStorageRow` per item, passing `item` and the computed `lifetime`.

## Relationships
- `src/modules/account/stores/credential.ts`: provides `useCredentialStore`, including the `lifetimes` state and the `loadSessionMode()` action.
- `src/modules/account/index.ts`: the module entry. Going by the file's header comment, it contributes this component to the `privacy-storage` slot.
- `src/modules/account/tests/account-storage-rows.spec.ts`: the spec file for this component.

## Notes
- The lifetime shown for `session` and `rememberMe` comes from the server's "remember me" (long) tier. It is not hardcoded in the page.
- Lifetimes are rounded up (`Math.ceil`) to whole days, and to whole hours for the staff variant.
- The page shows a dash, not a number of its own, until the session config has answered.
- Row data comes from `BROWSER_STORAGE_ITEMS` (`@/infrastructure/browser-storage.ts`) and each row is drawn by the `BrowserStorageRow` molecule (`@/ui/molecules/BrowserStorageRow.vue`).
