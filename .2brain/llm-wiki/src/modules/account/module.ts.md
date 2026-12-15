---
source: src/modules/account/module.ts
source_sha256: 611f13a8b7d52a974a971d8d0e5c143e3a55b171d7e1cb325fd381116e10e386
context_sha256: 53134a9e22cf115f516df7413186ccf3d8b09592de1f3a516cc747aeaddc4ae4
generated_at: 2026-12-14T10:14:37.235656+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/module.ts

## Purpose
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
