---
source: src/modules/account/module.ts
source_sha256: 611f13a8b7d52a974a971d8d0e5c143e3a55b171d7e1cb325fd381116e10e386
context_sha256: fdfca9c430d2b01e306a67de729386ec1d709a133def4cc137710c21e650c6cc
generated_at: 2026-12-19T11:09:49.626152+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/module.ts

## Purpose
Module manifest for the `account` module: a plain object satisfying `AppModule` that the kernel registry splices in by name. Declaring routes, navigation, response schemas, locales, slot contributions and the session credential here is what "having this module enabled" means. A build without it has no session proof, so everyone is a guest.

## Key elements
- **Default export** (`satisfies AppModule`), with these fields:
  - `name: 'account'` and `loadingKeys: ['account']`.
  - `session`: the `SessionCredential` handed to the shell (see below).
  - `setup`: fires `useCredentialStore().loadSessionMode()` once at boot. It is not awaited, and the code comment says it never rejects.
  - `routes`: imported from `./routes`.
  - `eventTargets: { account: 'UserTarget' }`: a parked account event opens the account's own page.
  - `navigation`: one `Profile` entry (order 70, section `account`, `IdCard` icon, label key `navigation.label-profile`).
  - `responseSchemas`: lazy import of `accountResponseSchemas` from `./response-schemas`.
  - `locales`: lazy `en` and `it` JSON dictionaries.
  - `slots`: lazy `defineAsyncComponent` contributions. `privacy-storage` and `privacy-sections` fill the privacy page. `app-banners` holds the verification and staff-enrollment banners. `app-dialogs` holds `ReauthDialog` and `IdleSessionDialog`.
  - `devBlocks`: a dev-only checklist of account features and the access roles/permissions area, linking to routes and `docs/modules/account.md`. It is `undefined` outside `import.meta.env.DEV`.
- **`session`** (a `SessionCredential`):
  - `authorize` sets `Authorization: Bearer <accessToken>` when a token exists. In `cookie` mode there is no token, so the HttpOnly cookie is used instead.
  - `hasSession`, `restore` and `noteActivity` delegate to the credential store.
  - `onUnauthorized` comes from `./session-refresh`.
  - `persistLocale` is `persistLocalePreference`.
- **`declare module '@/kernel/slots'`**: adds the `'terms-sections'` slot name, the checklist on the Terms page of what the operator must still write. It takes no props, and contributions are `<li>` items.

## Relationships
- `./stores/credential` supplies `useCredentialStore`, which backs all the session members and `setup`.
- `./session-refresh` supplies `onUnauthorized`.
- `./locale-preference` supplies `persistLocalePreference`.
- `./routes` supplies the route table.
- `src/modules/users/module.ts`: `devBlocks` links to the `UsersList` route with `routeOf: 'users'`. The doc comment says forms validate against `usersSchema`/`usersPasswordSchema` from the users barrel.
- `src/modules/observability/module.ts`: `devBlocks` links to the `Admin` route with `routeOf: 'observability'`.
- `src/modules/cart/module.ts` and `src/modules/orders/module.ts` are graph neighbors. Nothing in this file refers to them directly.
- The tests `development-block.spec.ts`, `record-targets.spec.ts`, `session-credential.spec.ts` and `session-refresh.spec.ts` sit alongside this file in the module. `scripts/audit/spec-gaps/SKILL.md` is also a neighbor.

## Notes
- Read the credential store inside each `session` member, never at module scope. The manifest is read before Pinia is installed.
- Who the visitor is (`viewer`, the rules, `isAuth`) stays in `infrastructure/session`, because the router guards need it before any domain code runs. This module owns only the proof of the session and the user's editable record.
- The `declare module` augmentation has to name the exact interface it merges into (`SlotNames`).
- Vite folds `import.meta.env.DEV` to false in a production build, so the `devBlocks` text does not ship.
- Banners, dialogs and privacy components are all lazy, so none joins the eager entry chunk.
