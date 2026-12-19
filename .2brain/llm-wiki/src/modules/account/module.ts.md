---
source: src/modules/account/module.ts
source_sha256: 611f13a8b7d52a974a971d8d0e5c143e3a55b171d7e1cb325fd381116e10e386
<<<<<<< HEAD
context_sha256: 53134a9e22cf115f516df7413186ccf3d8b09592de1f3a516cc747aeaddc4ae4
generated_at: 2026-12-14T10:14:37.235656+00:00
=======
context_sha256: fc640e65827ea4e37c7d0cb94974af9f3f0850b9c13509f697aadddbc5d92591
generated_at: 2026-12-19T06:12:24.752636+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/module.ts

## Purpose
<<<<<<< HEAD
Module manifest for `account`: a plain object satisfying `AppModule` that the kernel registry splices in by name. Declaring the routes, nav entry, response schemas, locale loaders, slot contributions and session credential here is what "having this module enabled" means. The module covers the visitor's own account: login, signup, profile, password reset and account deletion.

## Key elements
- **Default export (`satisfies AppModule`)** — the manifest. Fields:
  - `name: 'account'`, `loadingKeys: ['account']`.
  - `routes` — imported from `./routes`.
  - `navigation` — one `Profile` entry (`navigation.label-profile`, order 70, section `account`, `IdCard` icon).
  - `eventTargets: { account: 'UserTarget' }` — a parked account event opens the account's own page.
  - `responseSchemas` — lazy import of `accountResponseSchemas`.
  - `locales` — lazy `en` and `it` JSON dictionaries, wrapped with `dictionary`.
  - `setup` — fires `useCredentialStore().loadSessionMode()` once at boot, without awaiting. The comment says this reads the public config (`GET /config`) and never rejects.
  - `slots` — lazy `defineAsyncComponent` contributions: `privacy-storage`, `privacy-sections`, `app-banners` (verification and staff-enrollment banners) and `app-dialogs` (`ReauthDialog`, `IdleSessionDialog`).
  - `devBlocks` — dev-only documentation blocks, `undefined` in production builds. One block covers account features and one covers `access` (roles and permissions). Lines link to routes, including other modules' routes via `routeOf`, and some are `serverOnly`.
  - `session` — the `SessionCredential` object (see below).
- **`session`** (`SessionCredential`) — how the module proves a session to the shell:
  - `authorize` sets `Authorization: Bearer <accessToken>` when a token exists. In cookie mode there is no token and the HttpOnly cookie is sent on its own.
  - `hasSession`, `restore` and `noteActivity` delegate to the credential store.
  - `onUnauthorized` comes from `./session-refresh`.
  - `persistLocale` is `persistLocalePreference`.
- **`SlotNames` augmentation** — declares the `'terms-sections': true` slot on `@/kernel/slots`. It is the checklist on the Terms page and takes no props.

## Relationships
- `src/modules/account/stores/credential.ts` — `useCredentialStore` backs `authorize`, `hasSession`, `restore`, `noteActivity` and `setup`.
- `src/modules/account/session-refresh.ts` — supplies `onUnauthorized`.
- `src/modules/account/locale-preference.ts` — supplies `persistLocalePreference`, used as `persistLocale`.
- `src/modules/account/routes.ts` — supplies the module's routes.
- `src/modules/account/tests/development-block.spec.ts`, `record-targets.spec.ts`, `session-credential.spec.ts` and `session-refresh.spec.ts` — sit alongside the manifest and, judging by their names, cover the dev blocks, event targets, session credential and refresh. The file itself doesn't show what they assert.
- `src/modules/users/module.ts` — referenced in a dev block (`routeOf: 'users'`, `UsersList`). The doc comment says forms reuse `usersSchema`/`usersPasswordSchema` from the users barrel, but those imports are not in this file.
- `src/modules/observability/module.ts` — referenced in dev blocks (`routeOf: 'observability'`, route `Admin`).
- `src/modules/cart/module.ts`, `src/modules/orders/module.ts` — graph neighbors. Nothing in this file visibly references them; they may contribute to the `terms-sections` slot, but that isn't shown here.

## Notes
- The credential store must only be read inside calls, never at module scope. The manifest is read before Pinia is installed.
- The session's proof lives here (`src/modules/account/stores/credential.ts`). The viewer's identity (`viewer`, the rules, `isAuth`) stays in `infrastructure/session`, because the router guards need it before any domain code runs. A build without this module is a guest everywhere.
- `devBlocks` is gated on `import.meta.env.DEV`, which Vite folds to false in builds, so no dev text reaches production.
- The `declare module '@/kernel/slots'` augmentation must target that exact interface, because the slot name belongs to the augmented module.
- The Terms-page dev line links to `staticPageRouteName('terms')`. The "How sessions are kept" line reads `publicConfig.value?.session.mode`, falling back to "unknown: the API did not answer".
- The doc comment declares the subdomain `generic` and points to `docs/modules/account.md`.
=======
Module manifest for `account`: a plain object satisfying `AppModule` that the kernel registry splices in by name. The routes, nav entry, response schemas, locale loaders, slot contributions and session credential declared here are what "having this module enabled" means. It covers the visitor's own account: login, signup, profile, password reset and account deletion.

## Key elements
- **Default export (`AppModule` manifest)**, with these fields:
  - `name: 'account'` and `loadingKeys: ['account']`.
  - `routes`, imported from `./routes`.
  - `navigation`: one `Profile` entry (icon `IdCard`, section `account`, order 70, `plural: 2`, label key `navigation.label-profile`).
  - `eventTargets: { account: 'UserTarget' }`, so a parked account event opens the account's own page.
  - `responseSchemas`: lazy import of `./response-schemas` (`accountResponseSchemas`).
  - `locales`: lazy `en` and `it` JSON dictionaries.
  - `setup`: fire-and-forget `useCredentialStore().loadSessionMode()`. This reads the public config (`GET /config`) once at boot, and the call never rejects.
  - `devBlocks`: development-only documentation blocks (see Notes).
- **`session: SessionCredential`**: how the module proves a session to the shell.
  - `authorize` adds `Authorization: Bearer <accessToken>` when a token exists. In `cookie` mode there is no token, and the HttpOnly cookie is sent on its own.
  - `hasSession` and `restore` delegate to the credential store.
  - `noteActivity` calls the credential store's `noteActivity()`.
  - `onUnauthorized` comes from `./session-refresh`.
  - `persistLocale` is `persistLocalePreference`.
- **`slots`**: lazy `defineAsyncComponent` contributions.
  - `privacy-storage`: `AccountStorageRows.vue`.
  - `privacy-sections`: `AccountPrivacyItem.vue`.
  - `app-banners`: `AppVerificationBanner.vue` and `AppStaffEnrollmentBanner.vue`.
  - `app-dialogs`: `ReauthDialog.vue` and `IdleSessionDialog.vue`.
- **`SlotNames` augmentation**: declares the slot `'terms-sections': true`. This is the checklist in the red box on the Terms page. It receives no props, and each contribution is one or more `<li>`.

## Relationships
- **`./stores/credential`**: `useCredentialStore` supplies the token, `hasSession`, `restore`, `noteActivity` and `loadSessionMode` used by `session` and `setup`.
- **`./session-refresh`**: provides `onUnauthorized`.
- **`./locale-preference`**: provides `persistLocalePreference`.
- **`./routes`**: the route table.
- **`src/modules/users/module.ts`**: referenced in dev blocks (`routeOf: 'users'`, route `UsersList`). The docblock says forms validate against `usersSchema` and `usersPasswordSchema` from the users barrel.
- **`src/modules/observability/module.ts`**: referenced in dev blocks (`routeOf: 'observability'`, route `Admin`).
- **Tests** in `tests/` (`development-block`, `record-targets`, `session-credential`, `session-refresh`) cover the dev blocks, event targets, session credential and refresh behaviour. `scripts/audit/tier-parity/tier-parity.ts` is also a graph neighbor. This file doesn't say how it uses the manifest.

## Notes
- Credential-store access happens inside each `session` member and inside `setup`, never at module scope. The manifest is read before Pinia is installed.
- `devBlocks` is gated on `import.meta.env.DEV`, which Vite folds to `false` in a build, so none of that text reaches production. It has two blocks: the account's own features, and a second block for `module: 'access'` (roles and permissions). Some lines are `serverOnly`, and one shows the live session mode via `detail`.
- The `SlotNames` augmentation sits in `@/kernel/slots` because declaration merging only works against the interface under its original name.
- The session's proof lives in this module. Who the visitor is stays in `infrastructure/session` so router guards can read it before domain code runs. A build without this module is a guest everywhere.
- The docblock declares the subdomain `generic` and points to `docs/modules/account.md` for the context map.
>>>>>>> core
