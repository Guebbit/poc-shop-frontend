---
source: src/modules/products/tests/product-edit-missing-record.spec.ts
source_sha256: 8dfa5ae0f3b2821c21ee193cb53770e60cc03d31d84f1d23bd20c7ef2296954f
context_sha256: b99536f4ef3a2edadc8d44a67a929baf400221e03462bea74410c1785c24a203
generated_at: 2026-12-14T12:26:22.081340+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-edit-missing-record.spec.ts

## Purpose
Vitest spec covering how `ProductEdit.vue` handles a failed admin record read. The view reads the record without the toolkit's cache, so there is no `watch*` `onError` to catch the failure. The spec checks that a 404 sends the visitor to the Error page instead of leaving an empty form, and that any other failure shows a toast and does not redirect.

## Key elements
- `wireModulesIntoCore()`: called at import time to wire the modules into the core before the test setup runs.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator` with a `vi.fn()`.
- `vi.mock('@guebbit/vue-toolkit')`: keeps the real exports but overrides `useNotificationsStore` to return `{ addMessage: addMessageMock }`.
- `addMessageMock`: stub for the toast dispatcher.
- `router`: a memory-history router with a `/:locale` parent (`RouterView`) whose children come from `collectModuleRoutes(enabledModules)`.
- `apiRefusal(status, message)`: builds an `Error` carrying `status` and `errors: [{ message }]`, which matches the shape of a failed API call.
- `replace`: a `MockInstance` spy on `router.replace`. It resolves to `undefined`, so nothing navigates.
- `mountWithAdminRead(rejection)`: makes `orvalMutator` reject for `GET /products/p1` and resolve `undefined` for everything else. It then pushes `/en/products/p1/edit`, mounts `ProductEdit` with `id: 'p1'` and the router, vuetify and i18n plugins, and awaits `flushPromises()`.
- `beforeEach`: sets up a fresh Pinia, resets both mocks, re-creates the `replace` spy, and awaits `loadLocale('en')`.
- Tests:
  - A 404 calls `replace` with `{ name: 'Error', params: { locale: 'en', status: 404, message: 'error-page.not-found' } }`.
  - A 500 does not call `replace`, and `addMessageMock` is called with `'boom'`.

## Relationships
- `src/modules/products/views/ProductEdit.vue`: the component under test. It is mounted with `id: 'p1'`.
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked so the test can control what the `/products/p1` GET returns.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, which is imported by relative path.

## Notes
- The `replace` spy is created in `beforeEach` because the config's `restoreMocks` undoes spies before each test.
- Only the 404 case and the generic failure case (500) are tested. The module doc says 403 should also redirect, but the spec has no test for it.
- The tests return promises instead of using `async`/`await`.
