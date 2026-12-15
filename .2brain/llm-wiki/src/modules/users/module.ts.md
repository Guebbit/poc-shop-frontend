---
source: src/modules/users/module.ts
source_sha256: 91034b7ab4680695bac67fd1fcb04bcdf8d12e1265d1b0454fb8bc7b70b80377
context_sha256: 06d1a7bf6b1737c3e23888721b5dd89c5cd8f6de76b464eee026d8f0586fe231
generated_at: 2026-12-14T13:05:53.036619+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/module.ts

## Purpose
Module manifest for the `users` module. It registers the module's routes, navigation entry, audit/event link targets, response schemas and locale loaders with the app's module registry (`AppModule` from `@/kernel/registry`). The module covers admin-only user administration: list, detail, create and edit screens. Its doc comment classes it as a `generic` subdomain.

## Key elements
- **Default export**: an object that `satisfies AppModule`, with these fields:
  - `name: 'users'`.
  - `routes`: imported from `./routes`.
  - `loadingKeys: ['users']`.
  - `navigation`: one entry, `UsersList`. It uses label key `navigation.label-users-list`, `plural: 2`, `order: 50`, `section: 'admin'` and the `Users` icon from `lucide-vue-next`.
  - `auditTargets: { user: 'UserTarget' }`. This links audit-log entries to the user's staff page.
  - `eventTargets: { user: 'UserTarget', 'user.erased': false }`. This links bell/event entries to the same page. `user.erased` maps to `false`, so an erased account has no page to link to.
  - `responseSchemas`: a lazy `import('./response-schemas')` that resolves to `usersResponseSchemas`.
  - `locales`: lazy loaders for `en` and `it`, each importing its JSON file through `dictionary`.
  - `devBlocks`: a dev-only block titled "Accounts, by staff" that points to `docs/modules/users.md`. It lists the search/filter/sort/delete/restore/erase flow (route `UsersList`), create with a set-up mail (`UserCreate`), the single-account view (`UsersList`) and a `serverOnly` line about erasure across modules and phone encryption.

## Relationships
- `./routes` (`src/modules/users/routes.ts`): supplies the `routes` value. The route names `UsersList`, `UserCreate` and `UserTarget` used in this file belong to the same module.
- `src/modules/account/module.ts`: the doc comment says the account module reads the users module, for the field rules shared by signup and password forms. The users module depends on nothing, and the dependency does not run the other way.
- `src/modules/orders/module.ts`: a graph neighbor. This file shows no direct interaction with it.
- `src/modules/users/tests/record-targets.spec.ts`: a neighbor test. Its content isn't shown. By its name it probably covers the audit and event target mappings.

## Notes
- `devBlocks` is set only when `import.meta.env.DEV` is true. Vite folds that to `false` in a build, so the text does not reach production.
- Response schemas and locales are loaded lazily through dynamic imports, so they are not part of the initial manifest import.
- The `UsersList` route is used for both the list line and the "one account" line in `devBlocks`.
