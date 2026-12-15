---
source: src/modules/delivery/tests/preorder-fulfillment-table.spec.ts
source_sha256: 9505d4e985ab6409d47ce9957c51447ddeb51050531152869c57c496585cb1a4
context_sha256: e3771128e8c020b16f727bb6b864b512179695d3a31041092514e40a91ac5e91
generated_at: 2026-12-14T11:12:03.629865+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/preorder-fulfillment-table.spec.ts

## Purpose
Vitest component spec for `PreorderFulfillmentTable.vue`, the second tab of the delivery board. The store's read is spied, so the tests cover what the table asks the server for (the Late and Due-soon filters are passed through as server rules, never recomputed) and what each row displays: state, late flag, slip, deadline, and who canceled.

## Key elements
- **`router`**: a memory-history router with `/:locale` mounting `collectModuleRoutes(enabledModules)`, so order links resolve against the real route tree.
- **`mountTable(rows, props?)`**: creates the delivery store and replaces `fetchPreorderBoard` with a spy. The spy sets `preorderBoard` and `preorderBoardTotal` from `rows` and resolves with them. It mounts the component with the router, Vuetify and i18n, flushes promises, and returns `{ wrapper, read }`. `props` carries the optional `productId` and `productLabel`.
- **`beforeEach`**: installs a fresh Pinia, navigates to `/en/sales/preorders`, then loads the `en` locale.
- **`describe('what the table asks for')`**:
  - The initial read is page 1, `pageSize` 10, with every filter `undefined`.
  - The Late switch sends `late: true`.
  - The Due-soon switch sends `dueWithin: 7`.
  - A `productId` prop is passed to the read and shown as a chip labeled with `productLabel`. Closing the chip emits `clearProduct`.
- **`describe('what the URL carries')`**: a switched filter is written to the query as `fulfillment-late=true`. A link carrying `fulfillment-late` and `fulfillment-state` is read back into the filters before the first read.
- **`describe('what a row says')`**:
  - The order link, buyer email, line text and state label.
  - A paid-order hint, which is absent on an empty board.
  - The Late flag and the `+12 d` slip.
  - "No date yet" when `expectedAt` is cleared.
  - No late or slip markers on an on-time row.
  - A waiting row has `data-state="waiting"` and no answer-by deadline.
  - The cancel reason text for a canceled row.
  - The empty-state message.

## Relationships
- **`PreorderFulfillmentTable.vue`**: the component under test. The spec relies on its `data-test` hooks, its `clearProduct` emit, and its `fulfillment-*` query parameters.
- **`store.ts`**: provides `useDeliveryStore`. The spec spies on `fetchPreorderBoard` and writes to `preorderBoard` and `preorderBoardTotal`.
- **`delivery-fixtures.ts`**: provides `aPreorderFulfillmentOrder(overrides)`, the row builder used throughout.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` runs at module load, before the router is built from the module registry.

## Notes
- The URL test waits 50 ms with `setTimeout` because the query write is a `router.replace` that settles a task later.
- Expected strings are the English locale (for example "Waiting for stock" and "Cancelled with the order"), so the tests depend on `loadLocale('en')`.
- The order link is expected to resolve to `/en/orders/o7`.
