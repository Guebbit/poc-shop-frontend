---
source: src/modules/api-keys/tests/api-keys-list-revoke.spec.ts
source_sha256: 2aac8ba3bc4460ab7e4b620fd3be499c35f271743be2a73e9b9747ec2f267377
context_sha256: a1785b4b891852e0124b4baf834d3e8c23a37365b22266c87d4e56af77086c76
generated_at: 2026-12-14T10:44:49.156699+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/api-keys-list-revoke.spec.ts

## Purpose
Vitest spec for the revoke confirmation in `ApiKeysList.vue`. It checks the confirm request's message and when it carries a link to the audit trail filtered on that key. The link appears only if the visitor holds `read:AuditLog` and the build has the `AuditLog` route.

## Key elements
- `KEY` — fixture for one active, revocable key (`publicPrefix` `a1b2c3d4`, so its stored audit name is `sk_a1b2c3d4`).
- `vi.mock('@api', ...)` — keeps the real module exports but replaces `listApiKeys` so it resolves with only `KEY`.
- `makeRouter(withAudit)` — memory-history router mounted at `/:locale`, with children from `collectModuleRoutes(enabledModules)`. When `withAudit` is false it drops the route named `AuditLog`.
- `signIn(canReadAuditLog)` — signs in through `signInForTest()`, sets an admin viewer on the session store, and sets tenant abilities to `[['read', 'AuditLog']]` or `[]`.
- `askRevoke(router)` — replaces `useDialogStore().confirm` with a mock that resolves `false`. It navigates to `/en/api-keys`, mounts `ApiKeysList`, clicks `[data-test=row-revoke]`, and returns the `DialogRequest` passed to `confirm`.
- `beforeEach` — clears mocks, sets a fresh Pinia, and loads the `en` locale.
- Tests:
  - The message says anything still using the key stops authenticating immediately and that things it already set up, such as a webhook, keep running. This holds without `read:AuditLog`.
  - With `read:AuditLog`, `link.to` resolves to `/en/audit?audit-credential=sk_a1b2c3d4`. The label is "Recorded actions of this key (opens in a new tab)". The note says an empty list does not prove the key is safe.
  - No `link` property without `read:AuditLog`.
  - No `link` property when the audit route is absent from the router.

## Relationships
- `src/modules/api-keys/views/ApiKeysList.vue` — the component under test. It is mounted with the router, Vuetify and i18n plugins.
- `tests/support/unit/wire-modules.ts` — `wireModulesIntoCore()` is called at import time to wire the modules into core before tests run.
- `tests/support/unit/fake-session.ts` — `signInForTest()` provides the base signed-in session. `signIn` then overrides the viewer and abilities.
- `tests/unit/app/development-panel.spec.ts` — listed as a graph neighbor. Nothing in this file's content interacts with it directly.

## Notes
- The expected message and link text are asserted as literal English strings, so they depend on the `en` locale loaded in `beforeEach`.
- The test comment says the request that `confirm` receives is built by `useRowActions` and has the shape `{ message, color, link? }`. The "no link" tests assert that the `link` property is absent, rather than undefined.
- `signIn` must run before `askRevoke`, which creates its own dialog-store mock after the Pinia instance is set up.
