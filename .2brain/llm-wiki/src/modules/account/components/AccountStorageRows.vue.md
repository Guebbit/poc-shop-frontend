---
source: src/modules/account/components/AccountStorageRows.vue
generated_at: 2026-12-19T11:07:42.064236+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/AccountStorageRows.vue

## Purpose
A Vue component that renders the account module's cookie and browser-storage rows for the privacy page. These are the entries that keep a visitor signed in (`session`, `isAuth`, `rememberMe`, the device marker) and the OAuth hand-off keys. It outputs a single `<tbody>`, which the module contributes to the `privacy-storage` slot. A build without `account` therefore lists none of these rows.

## Key elements
- **`items`**: `BROWSER_STORAGE_ITEMS` filtered to entries whose `owner` is `'account'` or `'backend'`. The `'account'` entries come from the module's own `browser-storage.yaml`. The `'backend'` entries are every cookie the backend sets, meaning the session and sign-in cookies.
- **`lifetimes`**: a ref taken from `useCredentialStore()` via `storeToRefs`. It holds the deployment's stated session lifetimes from its public config.
- **`onMounted` hook**: calls `loadSessionMode()` on the credential store, fire-and-forget. The comment says this method never rejects. A failed read is dropped and retried, and the lifetimes stay blank.
- **`lifetimeOf(item)`**: computes the lifetime cell override for a row.
  - It returns `undefined` for any row other than `session` or `rememberMe`, so those rows keep their own text.
  - It returns `'—'` until `lifetimes` has loaded.
  - It computes `days = ceil(lifetimeSeconds.long / 86400)`.
  - For `session`, when `staffLifetimeSeconds` is defined, it uses the i18n key `browser-storage.rows.session.lifetimeStaff` with `days` and `hours = ceil(staffSeconds / 3600)`.
  - Otherwise it uses `browser-storage.rows.<id>.lifetime` with `days`.
- **Template**: one `BrowserStorageRow` per item, keyed by `item.id`, with `:item` and `:lifetime="lifetimeOf(item)"`.

## Relationships
- **`src/modules/account/stores/credential.ts`**: supplies `useCredentialStore`, which provides the reactive `lifetimes` and the `loadSessionMode()` action.
- **`src/modules/account/index.ts`**: the module entry. The file header says this component is contributed to the `privacy-storage` slot, and the module entry is the likely place for that wiring. The file itself does not show it.
- **`src/modules/account/tests/account-storage-rows.spec.ts`**: the spec for this component.
- The file also imports `BROWSER_STORAGE_ITEMS` and the `BrowserStorageItem` type from `@/infrastructure/browser-storage.ts`. It imports the `BrowserStorageRow` component from `@/ui/molecules/BrowserStorageRow.vue`, which draws each individual row.

## Notes
- Lifetime text comes from the server-stated config, not hardcoded page text. Until it loads, the two affected rows show a dash.
- Only the `session` row has a staff variant, shown when a staff lifetime is present. The `rememberMe` row always uses its plain `lifetime` key.
- `days` is derived from the `long` ("remember me") lifetime tier.
- `loadSessionMode()` is called inside `onMounted`. It is not awaited, and an ESLint floating-promise rule is disabled on that line.
