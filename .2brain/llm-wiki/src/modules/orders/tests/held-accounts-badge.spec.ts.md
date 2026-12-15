---
source: src/modules/orders/tests/held-accounts-badge.spec.ts
source_sha256: 163d5393ef06079d484bda9b5a8371e97bf7ebe013d66d4e78af645862e8de22
context_sha256: 0364299498d1896071f06febde3f8e17cec5288d72cbb83ab6e4c796204eb32f
generated_at: 2026-12-14T11:58:06.183067+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/held-accounts-badge.spec.ts

## Purpose
Vitest spec for the held-accounts nav badge (`src/modules/orders/composables/use-held-accounts-badge.ts`). It checks that the badge shows the total of held accounts flagged for review, that it is read passively and only for a person who may read purchase holds, and that it disappears on sign-out.

## Key elements
- `asked` / `total`: module-level state reset in `beforeEach`. `asked` records each `GET */purchase-holds` request's query params and whether the `Session-Passive` header was `'true'`. `total` is the `totalItems` and `totalPages` value the mocked list returns (default 3).
- `beforeEach`: sets a fresh Pinia, clears the shared `queryClient`, and registers an MSW handler for `*/purchase-holds`. The handler returns an empty `items` array with `meta` built from `total`.
- `wireBadge()`: finds the `HeldAccounts` entry in `ordersModule.navigation` and mounts its `badge` accessor through `mountBadge`, as the shell would.
- `signIn(can)`: puts a stub viewer (`staff-1`) in the session store, calls `signInForTest()`, and sets tenant abilities to `can` with empty platform abilities.
- Tests in `describe('the held-accounts badge')`:
  1. With `['read', 'PurchaseHold']`, the badge value equals `total`. Exactly one request is made, with the passive header, `review=true` and `pageSize=1`.
  2. With only `['read', 'Order']`, the badge value is `toBeUndefined` and no request is made.
  3. After `signOutForTest()`, the badge value is again `toBeUndefined`.

## Relationships
- `src/modules/orders/module.ts`: the default export `ordersModule` supplies the `navigation` entries, and the `HeldAccounts` entry's `badge` is what gets tested.
- `tests/support/unit/msw-server.ts`: provides the shared MSW `server` that the per-test handler is added to.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at import time to register modules with the core.
- `tests/support/unit/badge-host.ts`: `mountBadge` hosts the badge accessor in a component and returns its `result`.
- `tests/support/unit/fake-session.ts`: `signInForTest` and `signOutForTest` toggle the signed-in state.
- `tests/support/stub.ts`: `asStub` casts the partial viewer to the session viewer type.

## Notes
- The badge value is read from `result?.value`. Each test calls `flushPromises()` after mounting so the query can resolve.
- Passivity is asserted through the `Session-Passive` request header. The one-row request (`pageSize=1`) works because the total comes from `meta`, not from `items`.
