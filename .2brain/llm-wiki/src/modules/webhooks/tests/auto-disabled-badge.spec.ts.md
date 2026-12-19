---
source: src/modules/webhooks/tests/auto-disabled-badge.spec.ts
source_sha256: d16e5f1e2fea201249fd68324fb9555d5c84fd34ff978dc3d75019fc1533ea40
context_sha256: bef74060adc2122ed6a99c132fee0111b5776185d0a98d3f0bc83daa4abac154
generated_at: 2026-12-19T11:54:38.631182+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/auto-disabled-badge.spec.ts

## Purpose
Vitest spec for the webhooks nav badge (`src/modules/webhooks/composables/use-auto-disabled-badge.ts`). The badge is the total of the subscriptions list filtered to those the failure guard switched off. It is read passively, only for a person who may read subscriptions, and it disappears on sign-out.

## Key elements
- `asked` / `total`: Test state. `asked` records each request to the subscriptions list (query params plus whether the `Session-Passive` header was `true`). `total` is the `totalItems` and `totalPages` the mocked response returns (default 2).
- `beforeEach`: Sets up a fresh Pinia, clears `queryClient`, resets `asked` and `total`, and registers an MSW handler for `GET */webhooks/subscriptions`. The handler returns an empty `items` array with `meta` built from `total`.
- `wireBadge()`: Finds the `WebhooksList` entry in the module's navigation and mounts its `badge()` accessor with `mountBadge`, the way the shell runs it.
- `signIn(can)`: Sets a stub `SessionViewer` on the session store, calls `signInForTest()`, then sets tenant abilities from the given `[action, subject]` rules.
- Tests:
  - With `read WebhookSubscription`, the badge equals `total`. Exactly one request is made, with `Session-Passive: true`, `autoDisabled=true` and `pageSize=1`.
  - With only `read Locale`, the badge result is not set (asserted with `toBeUndefined`) and no request is made.
  - After `signOutForTest()`, the badge result is again not set (asserted with `toBeUndefined`).

## Relationships
- `src/modules/webhooks/module.ts`: Provides the default-exported `webhooksModule`. The test looks up its `WebhooksList` navigation entry and uses that entry's `badge` accessor.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to register modules with the core.
- `tests/support/unit/msw-server.ts`: Provides the shared MSW `server`, to which the test adds its subscriptions handler.
- `tests/support/unit/badge-host.ts`: `mountBadge` hosts the badge accessor and returns a `result` ref.
- `tests/support/unit/fake-session.ts`: `signInForTest` and `signOutForTest` simulate session changes.
- `tests/support/stub.ts`: `asStub` casts the partial viewer object to `SessionViewer`.
- It also uses `queryClient` and `useSessionStore` from `@/infrastructure`.

## Notes
- Assertions depend on `flushPromises()` after mounting and after sign-out, so the query and session reactivity can settle.
- The handler uses `pageSize: 1` in its meta and `totalPages: total`. The badge reads the count from the list total, not from `items`.
