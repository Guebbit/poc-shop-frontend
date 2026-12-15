---
source: src/modules/shop-tasks/tests/work-feed.spec.ts
source_sha256: 34553ac9cd358a5590d144856a9c0718fc16ae25cc1b1c7fe3ceb5161b42184d
context_sha256: 0e64dab92eac6fbe9be047fb2a54b52b5600f3af29f5746bec89a658fc581427
generated_at: 2026-12-14T12:42:59.803086+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/tests/work-feed.spec.ts

## Purpose
Vitest spec for `useShopWorkFeed`, the composable that feeds the staff nav badges. It checks that `GET /shop-tasks/summary` is read passively for anyone who may open a counted screen, that buyers are never asked, that route changes within the minute reuse the answer while a staff notice forces a fresh read, and that sign-out empties the counts.

## Key elements
- **`answer` / `reads`**: module-level test state. `answer` is the payload the mocked endpoint returns next. `reads` records each request as `{ passive }`, taken from the `Session-Passive` header.
- **`beforeEach`**: sets up a fresh Pinia, clears `queryClient` and the work counts, resets `answer` to `aSummary()` and `reads` to `[]`, and registers an MSW `GET */shop-tasks/summary` handler.
- **`signIn(can)`**: helper that sets a stub viewer (`staff-1`) on the session store, calls `signInForTest()`, and sets tenant abilities.
- **Test cases** (`describe('the shop work feed')`):
  - A staff member with `display Order` triggers one passive read. The `salesOrders` and `inventory` counts match the answer.
  - A buyer with only `read Order` triggers no reads, and the `salesOrders` count stays unset (`toBeUndefined`).
  - A route change (`router.push('/a')`) causes no extra read. Adding an inbox notification with code `shop-tasks.staff.unshipped` forces a second read, and `salesOrders` becomes 9.
  - Switching the viewer to `staff-2` triggers another read. `signOutForTest()` then leaves the `salesOrders` and `returns` counts unset.

## Relationships
- **`src/modules/shop-tasks/composables/use-shop-work-feed.ts`**: the unit under test, mounted through `mountBadge`.
- **`src/modules/shop-tasks/tests/summary-fixtures.ts`**: `aSummary()` builds the response payload, with overrides such as `{ salesOrders: 9 }`.
- **`tests/support/unit/msw-server.ts`**: supplies the MSW `server` used to stub the endpoint.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at module load.
- **`tests/support/unit/badge-host.ts`**: `mountBadge` mounts the composable in a host and returns a `router`.
- **`tests/support/unit/fake-session.ts`**: `signInForTest` and `signOutForTest` simulate session changes.
- **`tests/support/stub.ts`**: `asStub` casts partial objects to `SessionViewer`.

## Notes
- The viewer-change test uses `vi.waitFor` rather than `flushPromises`. The MSW handler runs a tick after the request leaves, so flushing the microtask queue is not enough.
- The spec resets `queryClient` and the work counts in `beforeEach`. The "reuse within the minute" behavior depends on cached query state, so it needs that clean slate between tests.
