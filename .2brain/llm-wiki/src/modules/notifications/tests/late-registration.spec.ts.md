---
source: src/modules/notifications/tests/late-registration.spec.ts
source_sha256: c5958d6a81801513114ee927763886354fb73a8ab63eb61f62dfa296fa65cb9d
context_sha256: 6a517a0e0afd1a198a5ca2ca1d0b7b89f81f898fecb41571bd01d344ee3dd213
generated_at: 2026-12-14T11:41:53.820819+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/tests/late-registration.spec.ts

## Purpose
A Vitest spec that checks what happens when a module registers its notices after `NotificationsBell` has already rendered. `shop-tasks` does this through a lazy import. Until registration lands, a row with its code shows as the generic notification. Once registration lands, the row is worded correctly without a reload.

## Key elements
- **`row`**: a `Notification` fixture with code `shop-tasks.stock-alert`. Only `shop-tasks` registers this code, and the contract lists the row.
- **`vi.mock('@/infrastructure/create-sse-client')`**: stubs the SSE client with a no-op `close`. The bell starts the inbox lifecycle, but the stream isn't under test.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` so it returns `parseOrvalFixture(method, url, ...)`. GET requests return `{ items: [row] }`.
- **`router`**: a memory-history router with no routes, because the row's link isn't under test.
- **`beforeAll`**: runs `setup()` only for the `notifications` module in `enabledModules`, so the shop's codes stay unregistered.
- **`beforeEach`**: creates a fresh Pinia, clears mocks, calls `signInForTest()`, sets the session viewer to a customer (`u1`), and loads the `en` locale.
- **`afterEach`**: unmounts the wrapper and empties `document.body`.
- **Test case** (`words a row that read as the generic notification until then`):
  1. Mounts the bell and opens the panel by clicking `[data-test=notifications-bell]`.
  2. Expects the single title `You have a new notification.`.
  3. Runs `setup()` of the `shop-tasks` module.
  4. Uses `vi.waitFor` to expect the title to become `Good news: Collar can be ordered again.`.

## Relationships
- **`NotificationsBell.vue`**: the component under test. It is mounted with the vuetify, i18n and router plugins, and its panel is found via `data-test=notifications-bell` and `notifications-panel`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time, before the mocks and setup.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` builds the mocked HTTP responses.
- **`tests/support/unit/fake-session.ts`**: `signInForTest()` sets up the signed-in state. The test then overrides `viewer` on `useSessionStore`.

## Notes
- The test calls each module's `setup` by hand. Those calls (the `notifications` one in `beforeAll`, the `shop-tasks` one inside the test) control when registration happens.
- `shop-tasks` registers through a lazy import, so the second assertion uses `vi.waitFor` rather than a single check.
