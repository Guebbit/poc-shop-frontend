---
source: src/modules/users/tests/user-create-view.spec.ts
source_sha256: 0a4e1a6f1b4be49a544dd4ac4027ac15219c600eb6ecca463afc26cb1563b677
context_sha256: fae3625e8264b5b89bc3b2a5afde5be2738f37962331d2b81eb4450f9b1e9bf7
generated_at: 2026-12-14T13:09:31.000502+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/user-create-view.spec.ts

## Purpose
Vitest spec for the admin create-user page (`UserCreate.vue`). It mounts the real view against a real memory-history router and checks the following:
- what the form refuses before sending anything;
- the exact payload it sends;
- where a successful create navigates;
- that an API refusal blocks the form in place.

Only `createUser` on the users store is spied.

## Key elements
- **`router`**: a memory-history router with `/:locale` and the children from `collectModuleRoutes(enabledModules)`, so success navigation resolves real routes.
- **`mountPage()`**: spies `useUsersStore().createUser` *before* mounting, because the view destructures it at setup. It mounts `UserCreate` with the router, Vuetify and i18n plugins, and returns `{ wrapper, create }`.
- **`fillAndSubmit(wrapper, {email, username})`**: types into the `input` inside the `data-test=user-email` and `data-test=user-username` wrappers, submits the form, then flushes promises.
- **`beforeEach`**: sets a fresh Pinia and sets `grantableRoles` on the session store to `['customer','manager','admin']`. It then loads the `en` locale and navigates to `/en/users/create`.
- **`afterEach`**: pushes `/en/users/create` again so any lazy route navigation still running is superseded.
- **Test cases** (`describe('UserCreate')`):
  - The "Active" switch defaults to on, and turning it off sends `active: false`.
  - An invalid email shows a field message and sends nothing.
  - A valid submit sends exactly `{email, username, role: undefined, active: true, locale: undefined, imageUpload: undefined}` with `{ requestOptions: undefined }`, then navigates to `/en/users/u-new`.
  - There is no password field and no setup-email switch. A note says the owner is "emailed a link", and the payload has no `password` or `sendSetupEmail` keys.
  - A 500 problem shows `user-create-submit-error` and stays on the create route.
  - The submit button is disabled while a create is in flight, so only one call is made.
  - A 422 problem carrying `field: 'email'` appears on the email field, not in the banner.
  - A caller with `grantableRoles = ['support']` sees only the "No staff role (customer)" option and `support` in the role `VSelect`.
  - A caller with no grantable roles has no role field and sends `role: undefined`.

## Relationships
- **`src/modules/users/views/UserCreate.vue`**: the component under test.
- **`src/modules/users/store.ts`**: `useUsersStore().createUser` is the only spied dependency.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` runs at import time to wire the modules into the core.
- **`tests/support/unit/fixtures.ts`**: `aProblem(status, errors)` builds the rejected API problems.
- **`tests/support/unit/fixtures-users.ts`**: `aUser(...)` builds the resolved user returned by `createUser`.

## Notes
- `createUser` must be spied before `mount`, since the view destructures it at setup.
- `afterEach` exists because a successful create starts a lazy route-component navigation that can finish after teardown and throw `history is not defined`.
- The in-flight test guards a past bug. `FormCard` bound only `:loading`, which in Vuetify 4.1.5 does not disable the button, so a second submit could fire a second request. `FormCard` now also binds `:disabled="loading"`.
- `data-test` attributes sit on Vuetify's wrapper elements, so tests target the inner `input`. The role select is found by `VSelect` component name plus `data-test`.
- The error test mimics `onResponseReject` output, where `details.field` is lifted to `field`.
- The spec also depends on non-neighbor modules for setup: the session store (`grantableRoles`), `i18n`/`loadLocale`, `vuetify`, `collectModuleRoutes` and `enabledModules`.
