---
source: src/modules/users/composables/use-role-options.ts
source_sha256: ae711a5b1ae8e8a8f2c6cbef464cf0d0d8b0bae8264856a87cb62ef5ee403c4b
context_sha256: b969d31eaa766534f94ab29577b753b4f839d6c521e1618a29ea21f3a49bd57d
generated_at: 2026-12-14T13:05:07.542535+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/composables/use-role-options.ts

## Purpose
A Vue composable that supplies the options for every role `v-select` in the users module. The roles come from the server, not a list in this repo. They are the roles the signed-in caller may assign, published as the `abilities` of `GET /account`. The picker therefore offers only what a write would accept, not a role the server would reject with `409`.

## Key elements
- **`RoleOption`** (interface): a `v-select` item with `value` and `title`. For a role, both are the same raw role name. Roles are deployment data, so their titles are not translated.
- **`useRoleOptions()`** (exported composable): returns two members.
  - **`grantableRoles()`**: a function that returns `session.grantableRoles`, the names the caller may assign. It is empty when they may assign none.
  - **`roleOptions(currentRole?)`**: builds the select items.
    - The first item is `{ value: '', title: t('user-access-dialog.role-none') }`. It means "no staff role", a plain customer, and it is the only translated option.
    - The grantable roles follow, de-duplicated through a `Set`.
    - If `currentRole` is given, it is added to the set. This lets the select still show a role the caller could not assign themselves.

## Relationships
- The role selects in `UserAccessDialog.vue`, `UserCreate.vue` and `UserEdit.vue` are the consumers of these options in the users module.
- `src/modules/users/index.ts` is a graph neighbor of this file.

## Notes
- `roleOptions` reads the session store each time it is called, so the options follow whatever the server last answered.
- The empty-string `value` stands for "no staff role", not a missing value.
- The composable calls `useI18n()` and `useSessionStore()`, so it must run inside a component `setup` or another valid injection context.
