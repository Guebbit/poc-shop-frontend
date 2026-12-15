---
source: src/modules/users/tests/user-edit-view.spec.ts
source_sha256: 011d35c5c3958f1ef94d7ba41de20fdd4befd67cf217b1cd711c07fba905fd01
context_sha256: accad2779842dff10b38e38c71723b02cda8ada0216b3c169cc9c16f4478f1e5
generated_at: 2026-12-14T13:09:42.908575+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/user-edit-view.spec.ts

## Purpose
Vitest spec that mounts the real admin `UserEdit` page against a real memory-history router and a mocked HTTP transport. It checks what the page sends when saving: the role is never part of the `PATCH` body. A role change goes through its own endpoint after a confirm dialog, and an unchanged role goes nowhere. `UserAccessDialog` is stubbed, because its picker and confirm behaviour is covered by `user-access-dialog.spec.ts`.

## Key elements
- `wireModulesIntoCore()`: called at module load to register the enabled modules with the core.
- `vi.mock('@/infrastructure/http')`: replaces the module with a bare `orvalMutator` mock.
- `router`: a real `createRouter` with `createMemoryHistory`. It mounts `collectModuleRoutes(enabledModules)` under `/:locale`.
- `LOADED_USER` / `USER_WITH_CONTACT`: user fixtures. The first is `u1`/`ada`, a `customer` with `ALL_USER_ACTIONS`. The second adds phone, website and locale.
- `loadedUser`: a mutable variable that selects which record `GET` returns. It is reset in `beforeEach`.
- `mockTransport()`: makes `orvalMutator` answer every call with `loadedUser` through `parseOrvalFixture`. A `DELETE` gets no body.
- `lastPatchBody()`: returns the `data` of the first recorded `PATCH` call, or `undefined` if there was none.
- `mountPage()`: mounts `UserEdit` with `id: 'u1'`, the router, vuetify and i18n plugins, and `UserAccessDialog` stubbed.
- `beforeEach`: creates a fresh Pinia, clears mocks, and sets `grantableRoles` to customer, manager and admin on the session store. It then loads the `en` locale and pushes `/en/users/u1/edit`.
- Test cases in `describe('UserEdit')`, as far as visible:
  - A non-role edit sends only the changed field (`{ username: 'ada2' }`) and opens no dialog.
  - A record with no phone, website or locale omits those keys from the `PATCH`.
  - Clearing phone or website sends `null`.
  - Clearing locale sends `null`.
  - A role change opens the confirm dialog with `skipPicker: true` and `chosenRole`. Nothing is sent until `confirm`. After confirm, only the `/users/u1/assign-role` door is called, with no `PATCH`.
  - A profile change combined with revoking the role sends `PATCH /users/u1` and then `POST /users/u1/revoke-role`.
  - Canceling the confirm dialog sends nothing.

## Relationships
- `src/modules/users/views/UserEdit.vue`: the component under test.
- `src/modules/users/components/UserAccessDialog.vue`: stubbed. The test finds it with `findComponent`, checks its `target` and `options` props, and emits `confirm` on it.
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked, and all request assertions read its recorded calls.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/mounted-vm.ts`: provides `emitOn` and `nextRenderTick`, which drive `VSelect` updates and re-renders.
- `tests/support/unit/fixtures-users.ts`: provides `aUser`, `ALL_USER_ACTIONS`, `NO_USER_ACTIONS` and `userActionsOf`.
- `tests/support/unit/fixtures.ts`: provides `aProblem`.
- `tests/support/unit/orval-fixture-schema.ts`: provides `parseOrvalFixture`, which builds the mocked responses, and `contractRequest`. Bodies are validated against `@api/schemas` (`UpdateUserByIdBody`, `AssignUserRoleBody`).

## Notes
- `contractRequest` validates each sent body against the real API schema. `UpdateUserByIdBody` is a `strictObject`, so unexpected keys or empty-string values fail. This was introduced after an e2e-caught bug where `''` phone, website or locale caused a 422.
- `VSelect` values are set by emitting `update:modelValue` through `emitOn`, not with `setValue()` on the hidden native `<select>`.
- The tests use promise chains with `flushPromises` rather than `async`/`await`.
- The tests call a `postsTo(...)` helper that is not defined in the visible portion of the file. `aProblem`, `NO_USER_ACTIONS`, `userActionsOf`, `useDialogStore` and `useSessionStore` are imported, and only `useSessionStore` is used in the visible portion.
