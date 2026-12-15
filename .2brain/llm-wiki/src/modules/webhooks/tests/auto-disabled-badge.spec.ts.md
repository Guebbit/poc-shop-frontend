---
source: src/modules/webhooks/tests/auto-disabled-badge.spec.ts
generated_at: 2026-12-14T13:15:10.218121+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/auto-disabled-badge.spec.ts

## Purpose
Vitest unit spec for the webhooks nav badge (`src/modules/webhooks/composables/use-auto-disabled-badge.ts`). The badge shows the total of subscriptions that the failure guard auto-disabled. It is read passively, only for a person who may read subscriptions, and it disappears on sign-out.

## Key elements
- **`asked` / `total`**: module-level state. `asked` records each request to the subscriptions list (query params plus whether `Session-Passive: true` was sent). `total` is the `totalItems` and `totalPages` value the mock returns, 2 by default.
- **`beforeEach`**: sets a fresh Pinia, clears `queryClient`, and resets `asked` and `total`. It registers an MSW handler for `GET */webhooks/subscriptions` that logs the request and returns an empty `items` list with `meta` built from `total`.
- **`wireBadge()`**: finds the `WebhooksList` entry in `webhooksModule.navigation` and mounts its `badge()` accessor through `mountBadge`, as the shell does.
- **`signIn(can)`**: sets a stub `SessionViewer` on the session store, calls `signInForTest()`, then sets tenant abilities to `can`.
- **Tests** (`describe('the webhooks badge')`):
  - With `read WebhookSubscription`, the badge value equals `total`. Exactly one request is made, it is passive, and it carries `autoDisabled=true` and `pageSize=1`.
  - With only `read Locale`, the badge value is unset (`toBeUndefined`) and no request is made.
  - After `signOutForTest()`, the badge value is unset (`toBeUndefined`).

## Relationships
- `src/modules/webhooks/module.ts`: the default export `webhooksModule` supplies the `navigation` entry named `WebhooksList` whose `badge` accessor is under test.
- `tests/support/unit/msw-server.ts`: provides the shared MSW `server`, which the spec overrides per test.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at import time to wire modules into core.
- `tests/support/unit/badge-host.ts`: `mountBadge` hosts the accessor and returns `{ result }`.
- `tests/support/unit/fake-session.ts`: `signInForTest` and `signOutForTest` simulate authentication.
- `tests/support/stub.ts`: `asStub` casts a partial viewer object to `SessionViewer`.

## Notes
- The mock sets `pageSize: 1` in `meta` and returns no items. The badge value is the list's total count, not the number of rows.
- Each test calls `flushPromises()` after mounting so the query can resolve before the assertions run.
- The spec also imports `queryClient` and `useSessionStore` from the app's infrastructure layer (`@/infrastructure/query-client.ts` and `@/infrastructure/session.ts`), to clear cached queries and set up the session.
