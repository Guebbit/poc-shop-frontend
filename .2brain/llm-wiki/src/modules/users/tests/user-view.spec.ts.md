---
source: src/modules/users/tests/user-view.spec.ts
source_sha256: e27f28bedbd606e51296d7ec36d0bb07d21595061cd27958aacc69cf48696879
context_sha256: f9ad72fcc814b26dfd316d18bdd6c04a64ba7d9aa4b6a1f899b5e0825130108c
generated_at: 2026-12-14T13:10:19.220477+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/user-view.spec.ts

## Purpose
Vitest spec for the user detail page (`UserTarget.vue`). It mounts the real component against a real memory-history router and checks one behavior: the "History" link renders only for a visitor who holds `read:AuditLog` (CASL subject `AuditLog`). It follows the same template as the order view spec in the orders module (`order-view.spec.ts`).

## Key elements
- **`router`**: a memory-history router with a `/:locale` parent route whose children come from `collectModuleRoutes(enabledModules)`. The `AuditLog` route name therefore resolves to the real route.
- **`A_USER`**: a fixed `User` fixture (`id: 'u1'`, role `admin`, `actions: NO_USER_ACTIONS`).
- **`signIn(canReadAuditLog)`**: calls `signInForTest()`, sets a viewer on the session store, and calls `setAbilities`. The tenant ability is `[['read', 'AuditLog']]` or `[]`, and the platform ability is always empty.
- **`mountUser()`**: stubs `store.watchUser` with `noopWatchHandle()`, seeds `A_USER` via `addUser`, sets `selectedUserId`, and mounts `User` with the router, vuetify and i18n plugins.
- **`beforeEach`**: creates a fresh Pinia, loads the `en` locale, then pushes `/en/users/u1` and waits for the router to be ready.
- **Tests** (`describe('the "History" link')`):
  - The link `[data-test=user-history]` is absent without the ability.
  - With the ability, the link's `href` is `/en/audit?target=u1`.
  - The link is absent on a build without the `observability` module, even with the ability. This test builds a separate router from `enabledModules` minus `observability`, and mounts without throwing.

## Relationships
- `src/modules/users/views/UserTarget.vue`: the component under test, mounted with `props: { id }`.
- `src/modules/users/store.ts`: `useUsersStore` supplies `addUser`, `selectedUserId` and `watchUser`. `watchUser` is spied on so the store's own fetch never runs.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at module load, before the router is built.
- `tests/support/unit/watch-handle.ts`: `noopWatchHandle` is the return value of the stubbed `watchUser`.
- `tests/support/unit/fixtures-users.ts`: `NO_USER_ACTIONS` is used in `A_USER`.
- `tests/support/unit/fake-session.ts`: `signInForTest` is called from `signIn`.
- Outside the listed neighbors, the spec also uses the session store, `i18n`/`loadLocale`, the vuetify plugin, and `collectModuleRoutes` and `enabledModules`.

## Notes
- The third test exists because `observability` is not among `users`' declared `dependsOn` reaches. The view therefore guards the link with `router.hasRoute` instead of assuming `AuditLog` exists.
- The third test duplicates the store seeding and mount code inline, because it needs its own router.
