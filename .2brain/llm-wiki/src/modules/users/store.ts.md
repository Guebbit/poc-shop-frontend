---
source: src/modules/users/store.ts
source_sha256: 57c0b68b449d2b97aa190281d65290aeb2a869f0504d8534321a05f4f71aa2be
context_sha256: be3a1123ad535553b78d8247bd5134346dc8a0888c60f42cc528e721429dc11e
generated_at: 2026-12-14T13:06:49.680009+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/store.ts

## Purpose
Pinia store (`useUsersStore`, id `'users'`) for the users resource. It uses the toolkit's `useStructureCrudApi` to provide a record cache, filters, pagination, and CRUD and search actions. It also adds hand-written actions for hard delete, restore, activate/deactivate, and role assignment and revocation. A further `applyAccessChange` action turns a confirmed role/status choice into the right calls. Only its doc comment describes that action, because its body is past the part of the file shown here.

## Key elements
- **`useUsersStore`**: the exported store. It destructures the toolkit's generated state and actions:
  - State: `users` (item dictionary), `usersList`, `selectedUserId`, `currentUser`, `filters`, `loading`, `pageCurrent`, `pageSize`, `pageTotal`, `pageItemList`.
  - Actions: `fetchUsers`, `fetchPaginationUsers`, `watchSearchUsers`, `fetchOneUser`, `watchOneUser`, `invalidateTarget`, `createUser`, `updateUser`, `deleteUser`, and the helpers `addUser`, `deleteTarget` and `fetchAny`.
- **`UserRecord`**: exported type alias of `User`. It is what the cache holds, and list rows are also stored as this type.
- **API mapping** passed to `useStructureCrudApi`:
  - `list` and `search`: `search` maps the filters to `searchUsers`. It wraps the single `id` filter into a one-element array, and converts the CSV `sort` with `sortTokensOf(..., UserSortItem)`.
  - `get`: `getUserById`.
  - `create`: uses the multipart endpoint when `imageUpload` is present, and the plain JSON endpoint otherwise.
  - `update`: always `PATCH`. With an upload it goes through `uploadThenClear`, which sends the multipart request first and the `null` clears as a follow-up JSON PATCH.
  - `remove`: soft delete via `deleteUserById`.
  - `optimisticPatch`: drops `imageUpload` and strips `null` values from `locale`, `phone`, `website` and `imageUrl` using `omitNulls`.
- **`hardDeleteUser(userId)`**: permanent delete through `deleteTarget(() => hardDeleteUserById(userId), userId)`.
- **`restoreUser`**: undoes a soft delete. It calls `restoreUserById`, writes the response into the cache with `addUser`, and returns it.
- **`activateUser` / `deactivateUser`**: call the activate and deactivate endpoints and cache the returned user.
- **`assignRole(userId, role)` / `revokeRole(userId)`**: call the role endpoints. `role` should come from the session's `grantableRoles`. Per the doc comments, the 409s are `USER_ROLE_ALREADY_ASSIGNED` and `USER_ROLE_NOT_ASSIGNED`.
- **`asRecords` / `USER_LIST_KEYS`**: mark the list fields a row omits as `undefined` (via `unsetOmitted`), so the `partial` merge clears them on a cached record.
- **`listStale`** (`createListStaleTracker`): records which cached accounts a list row has disagreed with since their last detail read. `list` and `search` both call `listStale.note(...)`.
- **`UsersFilters`**: the filter type. It is `SearchUsersRequest` minus pagination, with `id` as a single string and `sort` as a CSV string.

## Relationships
- **`@api`**: all HTTP calls go through the generated client functions (`listUsers`, `searchUsers`, `restoreUserById`, and the rest).
- **`@types`**: supplies `User`, `UserListItem` and the request types.
- **Shared helpers**: the store imports `omitNulls` and `uploadThenClear`, `queryClient`, `sortTokensOf`, and `createListStaleTracker` and `unsetOmitted` from `@/infrastructure`.
- **`@guebbit/vue-toolkit`**: provides `useStructureCrudApi`, called with `resourceKey: 'users'` and the shared `queryClient`.
- **Views**: `src/modules/users/views/UsersList.vue`, `src/modules/users/views/UserCreate.vue`, `src/modules/users/views/UserEdit.vue` and `src/modules/users/views/UserTarget.vue` are the store's consumers. The comments mention that `UsersList.vue` stores list reads with `partial: true` and that `UserEdit.vue` sends only its form's fields.
- **`src/modules/users/index.ts`**: sits next to the store in the module.
- **Tests**: `src/modules/users/tests/store.spec.ts` covers the store directly. The view specs (`user-create-view.spec.ts`, `user-view.spec.ts`, `users-list-view.spec.ts`) cover views that use it.
- **`scripts/lighthouse/summary.ts`**: related in the dependency graph. The visible code shows no interaction.

## Notes
- Soft and hard delete are separate methods on purpose, so the irreversible one is never reached by passing a wrong flag. `deleteUser` keeps the record with `deletedAt` set, and calling it again does not restore the user. Only `restoreUser` does.
- `update` is `PATCH` rather than `PUT`, so fields the form doesn't send (`locale`, `phone`, and others) are not wiped.
- A multipart write cannot carry `null`, so clearing a field while uploading takes two requests. `UpdateUserData` is the JSON `PATCH` body plus `imageUpload`, rather than the generated multipart type, because that type has no `imageUrl` field.
- In `optimisticPatch`, `null` means "leave the optimistic guess alone". The real clear only shows once the server response arrives.
- The doc comment says this store has the same shape as the products store.
