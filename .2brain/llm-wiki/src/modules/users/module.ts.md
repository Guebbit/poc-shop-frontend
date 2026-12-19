---
source: src/modules/users/module.ts
source_sha256: 91034b7ab4680695bac67fd1fcb04bcdf8d12e1265d1b0454fb8bc7b70b80377
context_sha256: 8f7dab061931392378874c8216e0cd5a9f1a8dd3d7a338a2f6e727ed65f1af23
generated_at: 2026-12-19T11:53:12.304233+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/module.ts

## Purpose
Module manifest for the `users` module. It registers the admin-only user screens (list, detail, create, edit) with the app's module registry by supplying routes, a navigation entry, audit/event link targets, response schemas and locale loaders.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object. Its fields:
  - `name: 'users'`
  - `routes`: imported from `./routes`.
  - `loadingKeys: ['users']`.
  - `navigation`: one entry, `UsersList`, in the `admin` section. It uses label key `navigation.label-users-list`, `plural: 2`, `order: 50` and the `Users` icon from `lucide-vue-next`.
  - `auditTargets: { user: 'UserTarget' }`: links user records in the audit log to the `UserTarget` route.
  - `eventTargets: { user: 'UserTarget', 'user.erased': false }`: does the same for the bell. `user.erased` is set to `false`, so erased accounts get no link.
  - `responseSchemas`: lazy `import('./response-schemas')`, which returns `usersResponseSchemas`.
  - `locales`: lazy-loaded `en` and `it` JSON dictionaries, each passed through `dictionary` from `@/kernel/registry`.
  - `devBlocks`: development-only. It defines an "Accounts, by staff" block that links to `docs/modules/users.md` and lists the module's features. The lines for list/search/filter/sort, create and account detail link to routes (`UsersList`, `UserCreate`). The erasure and phone-encryption line is marked `serverOnly`.

## Relationships
- **`./routes`** (`routes.ts`): supplies the `routes` array. The route names used here (`UsersList`, `UserCreate`, `UserTarget`) refer to routes defined there.
- **`src/modules/account/module.ts`**: the doc comment says account depends on users, for the field rules shared by signup and password forms. Users does not depend on account.
- **`src/modules/orders/module.ts`**: appears as a graph neighbor. This file does not reference it directly.
- **`src/modules/users/tests/record-targets.spec.ts`**: a neighbor spec, presumably covering the audit and event target mappings. The manifest does not reference it.
- **`scripts/audit/spec-gaps/SKILL.md`**: a neighbor audit tooling doc. The manifest does not reference it.

## Notes
- `devBlocks` is gated on `import.meta.env.DEV`. Vite folds this to `false` in a build, so the block text is not in production output.
- The module declares no dependencies on other modules. The dependency direction is account → users.
- Its subdomain is `generic`. The doc comment describes it as a standard admin CRUD over a user record.
- The doc comment points to `docs/modules/users.md` § "Its neighbourhood" for the context map.
