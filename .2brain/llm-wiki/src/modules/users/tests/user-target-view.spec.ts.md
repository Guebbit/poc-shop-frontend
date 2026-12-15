---
source: src/modules/users/tests/user-target-view.spec.ts
source_sha256: b4f9ff294fae83df79374276077a22b2e4756a1a061d09fe5c2ab870a7829081
context_sha256: 3d373fde2f9bbd60ef4e0dac3bd9944a7c20c1d37d84dc2193560a389569f9e5
generated_at: 2026-12-14T13:10:04.255564+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/user-target-view.spec.ts

## Purpose
Vitest spec for the admin user-detail page (`UserTarget.vue`). It mounts the real page against a real memory-history router built from the enabled modules' routes. HTTP is mocked at the `orvalMutator` boundary. It checks that controls are gated by the row's own `actions`, that staff get no second-factor control, and that the "Manage access" confirm flow works. The flow is driven through a stubbed `UserAccessDialog`. That dialog's own behaviour is tested in `user-access-dialog.spec.ts`.

## Key elements
- **`router`**: a `createRouter` with `createMemoryHistory`. It has a `/:locale` parent whose children come from `collectModuleRoutes(enabledModules)`.
- **`queueGetResponses(...users)`**: mocks `orvalMutator`.
  - GET calls return the queued `User` fixtures in order, and the last one repeats once the queue runs out.
  - Non-GET calls answer with the first user, except DELETE, which answers with no body.
  - Every response passes through `parseOrvalFixture`.
- **`mountPage()`**: mounts `UserTarget` with `id: 'u1'` and the router, Vuetify and i18n plugins. `UserAccessDialog` is stubbed.
- **`signInHolding(tenant)`**: signs in via `signInForTest`, sets an `admin` viewer, and sets abilities with the given tenant rules and no platform rules. `beforeEach` uses it to grant `update:User`.
- **`beforeEach`**: sets a fresh Pinia, clears mocks, signs in, loads the `en` locale, and navigates to `/en/users/u1`.
- **`describe('User (detail page)')`** covers:
  - No Edit or access button when `NO_USER_ACTIONS` is set.
  - Both buttons when `ALL_USER_ACTIONS` is set.
  - A support-style row (`update` and `assignRole` only) still shows Edit and the access button.
  - No `user-disable-two-factor` control even when `twoFactorEnabledAt` is set.
  - Confirming the dialog sends role and status changes to separate endpoints and never sends a PATCH.
  - Cancelling the dialog sends no PATCH.
- **`describe('… the account state staff see')`**: checks the state tiles (`user-verified`, `user-locale`, `user-erases-on`, `user-two-factor-since`, `user-terms`, `user-analytics-consent`) through the `TILES` list and the `shownTiles` helper. The "full record" test expects every tile to render with its formatted value, using `formatDateTime`, `formatDeadline` and i18n strings. The rest of that block is not shown here.

## Relationships
- **`src/modules/users/views/UserTarget.vue`**: the component under test, mounted directly.
- **`src/modules/users/components/UserAccessDialog.vue`**: stubbed in the mount. The test finds it with `getComponent`, checks its `target` prop, and fires `confirm` and `cancel` through `emitOn`.
- **`src/infrastructure/http/index.ts`**: the module is replaced by a bare `orvalMutator` mock. Every request is asserted against its calls.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` runs at import time to register the modules with the core.
- **`tests/support/unit/fake-session.ts`**: `signInForTest` sets up the signed-in session.
- **`tests/support/unit/fixtures-users.ts`**: `aUser`, `ALL_USER_ACTIONS`, `NO_USER_ACTIONS` and `userActionsOf` build the user rows.
- **`tests/support/unit/mounted-vm.ts`**: `emitOn` fires events on the stubbed dialog.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates mock responses against the API contract. `contractRequest` validates the request body of the assign-role call.

## Notes
- The role change goes to `POST /users/u1/assign-role` with body `{ role: 'manager' }`. The deactivation goes to `POST /users/u1/deactivate`. Neither is a field of a PATCH, and the test asserts that no PATCH is made.
- The dialog is stubbed so the suite can emit events directly, instead of dealing with `v-dialog` teleporting and lazy rendering in jsdom.
- The `wireModulesIntoCore()` call sits at the top level next to the `vi.mock` of the HTTP module.
