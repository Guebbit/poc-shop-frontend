---
source: src/modules/notifications/tests/use-notification-link.spec.ts
source_sha256: 307ae5a5d6371582f9d20d59256b4e95a6d4ef47795225742572d674cde2b219
context_sha256: 32caa181851aa1fe75425bb64ee036a1a1e9e906ec6a9941f334433c64f78776
generated_at: 2026-12-14T11:43:10.046404+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/tests/use-notification-link.spec.ts

## Purpose
Vitest spec for `useNotificationLink`, the single resolver that turns a notice's target into a router location. It checks that named targets need a route the build ships, that path targets must resolve to a real page (query kept, catch-all refused), and that both respect the route's `meta.can` permission.

## Key elements
- **`router`**: an in-memory Vue Router with three routes: `TaskDetail` (`/:locale/tasks/:id`, open), `Secret` (`/:locale/secret`, gated by `meta.can: ['read', 'Note']`), and a `NotFound` catch-all.
- **`renderNothing`**: a render function that returns `null`, so the host component draws nothing.
- **`mountLink()`**: mounts a throwaway component with the router plugin and calls `useNotificationLink()` in `setup`. It returns the link-maker function, built inside a component the way the bell builds it.
- **`beforeEach`**: installs a fresh Pinia and sets `useSessionStore().tenantAbility` to an empty CASL ability (`createMongoAbility([])`).
- **`describe('a named target')`**: covers four cases.
  - A shipped route with params links.
  - An unknown route (`Nowhere`) returns `undefined`.
  - A gated route (`Secret`) returns `undefined` for a reader without permission.
  - No target returns `undefined`.
- **`describe('a path target')`**: covers four cases.
  - `tasks/t1?tab=open` returns a string that keeps `?tab=open` and matches `/^\/[a-z]{2}\/tasks\/t1/`.
  - A path only the catch-all matches (`no/such/page`) returns `undefined`.
  - A gated path (`secret`) returns `undefined`.
  - After `signInForTest()`, setting a viewer and a `read Note` ability makes `secret` resolve.

## Relationships
- Tests `useNotificationLink` from `../composables/use-notification-link`.
- Imports the `NoticeTarget` type from `../notice-registry` to type the link-maker's argument.
- Uses `signInForTest` from `tests/support/unit/fake-session.ts` in the permitted-reader case.

## Notes
- The path-target tests expect a locale prefix (`/xx/...`) on the result, though the input paths have none. The composable presumably adds it, and the spec only asserts the resulting shape.
- Path results are checked as strings, so the string form is what the composable resolves and returns.
- The `router` is module-level and shared across tests. Only the session state is reset in `beforeEach`.
- The spec sets session store state (`tenantAbility`, `viewer`) directly rather than going through any sign-in flow, apart from the `signInForTest()` helper.
