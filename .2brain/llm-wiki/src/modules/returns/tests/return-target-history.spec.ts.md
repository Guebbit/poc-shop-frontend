---
source: src/modules/returns/tests/return-target-history.spec.ts
source_sha256: b04fe535eded3a740b0b0de5ed40719ff764763542e91ed633f702f849574b0a
context_sha256: a5fed5e9c2dfe9b8cfe340e967144378f86ebd35c555a417b1783bd5581d1d8f
generated_at: 2026-12-14T12:38:36.609528+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/return-target-history.spec.ts

## Purpose
Vitest spec for the "History" link on a return's page (`ReturnTarget.vue`). The link points to the audit log filtered on that return, and it is shown only to a caller who may read the audit log. It lives in its own file because `return-target.spec.ts` mocks the router away, while this link needs the real route table.

## Key elements
- `router`: a `vue-router` instance on memory history. It mounts `collectModuleRoutes(enabledModules)` as children of a `/:locale` route, so the link resolves to the real audit route.
- `openReturn()`: registers an MSW handler for `GET */returns/r1` that returns `aReturn({ id: 'r1' })`. It then pushes `/en/returns/r1`, waits for the router, mounts `ReturnTarget` with `id: 'r1'` and the router, vuetify and i18n plugins, and flushes promises. It resolves to the wrapper.
- `signIn(canReadAuditLog)`: calls `signInForTest()`, sets the session viewer to an admin operator, and calls `setAbilities`. The tenant abilities are `[['read', 'AuditLog']]` when allowed and `[]` otherwise. Platform abilities are empty.
- `beforeEach`: sets a fresh active Pinia and loads the `en` locale.
- Tests in `describe('ReturnTarget history')`:
  - With `read:AuditLog`, `[data-test=return-history]` has `href` `/en/audit?target=r1`.
  - Without it, that element does not exist.

## Relationships
- `src/modules/returns/views/ReturnTarget.vue`: the component under test.
- `src/modules/returns/tests/return-fixtures.ts`: supplies `aReturn` for the mocked return response.
- `tests/support/unit/msw-server.ts`: supplies the shared MSW `server`, used to stub the return read.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load, before the router is built.
- `tests/support/unit/fake-session.ts`: `signInForTest()` establishes the signed-in state that `signIn` builds on.
- It also imports `i18n`/`loadLocale`, the vuetify instance, `useSessionStore`, `collectModuleRoutes` and `enabledModules` from the app itself.

## Notes
- The route table comes from the real enabled modules, so the expected `href` depends on the actual audit route and its `target` query parameter.
- The tests return promises rather than using `async`/`await`.
