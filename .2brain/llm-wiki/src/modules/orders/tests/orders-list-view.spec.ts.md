---
source: src/modules/orders/tests/orders-list-view.spec.ts
source_sha256: 72c5c798e5171e0b53381e096236c605f9d39d1e6576b8f6cd2f4404ef1a1cd3
context_sha256: deebfba59e008426ff8c3f6d141e68c08c2221660a2eb502fb15af5072953368
generated_at: 2026-12-14T12:00:25.262435+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/orders-list-view.spec.ts

## Purpose
Vitest suite for the `OrdersList` page (`src/modules/orders/views/OrdersList.vue`). It checks what the page decides to render and do: the New order button, the RF-reference lookup (`payments`' `OrderReferenceSearch`), the row delete/restore/permanent-delete controls, and how list rows merge into the orders store. The lookup's own behavior is tested elsewhere (`src/modules/payments/tests/order-reference-search.spec.ts` and `src/modules/payments/tests/store.spec.ts`). This suite only checks that the page mounts it.

## Key elements
- **Module-level setup**
  - `wireModulesIntoCore()` runs at import time.
  - `@guebbit/js-toolkit` is mocked so `downloadBlob` is a `vi.fn()`.
  - `@api` is mocked so `searchOrders` is a `vi.fn()`. Only the soft-deleted-row suite and the cached-order suite use it. The other suites stub the store's search directly.
  - `router` is a memory-history router with `/:locale` as the parent route. Its children come from `collectModuleRoutes(enabledModules)`.
- **`beforeEach`**: sets a fresh Pinia, clears mocks, loads the `en` locale, then pushes `/en/orders` and waits for the router.
- **Sign-in helpers** set the session viewer and abilities (`signInForTest` plus `session.setAbilities`):
  - `signInAsPaymentRecorder` grants `create:Payment`.
  - `signInAsOrderCreator` grants `create:Order`.
  - `signInAsOrderDeleter` grants `delete:Order`.
- **`mountList(scope = 'mine' | 'all')`**: spies on `orders.watchSearchOrders` to return a stub (`search`, `error`). It then mounts `OrdersList` with the router, Vuetify and i18n, and stubs `OrderReferenceSearch` by name.
- **`order(id, deletedAt?)`**: builds a list item with `anOrderListItem`.
- **`deleteFlags(remove, permanent, restorable)`**: builds the server `actions` object. Delete, hard-delete and restore are set from the arguments, and every other action is `false` or empty.
- **Test groups**
  - *New order button*:
    - On the staff page (`all`), a viewer who may create orders sees `[data-test=orders-new]`, and its `href` is `/en/sales/orders/new`.
    - A viewer without the ability doesn't see it.
    - It isn't shown on the account page (`mine`), even to a viewer who may create orders.
  - *RF-reference lookup*:
    - Hidden without the payment ability.
    - Hidden on the `mine` scope, even for an operator.
    - Shown on the `all` scope for an operator.
    - When it emits `found` with an order id, the page pushes `/en/orders/o1/edit`. The test uses `emitOn` and `vi.waitFor`.
  - *Soft-deleted row*: a live canceled row shows Delete, and a deleted row shows Restore instead. Clicking `row-restore` calls `orders.restoreOrder('gone')`.
  - *Row over a cached full order*: list rows merge over an order already cached by the detail page. The test checks that `email` survives and `totalPrice` comes from the list.
  - *Permanent-delete action*: shown only on a canceled unpaid row. The visible part of the test sets up an open row and a canceled one, and the rest isn't shown.

## Relationships
- **`src/modules/orders/views/OrdersList.vue`**: the component under test. It's mounted with a `scope` prop, or with no props in the soft-deleted and cached-order suites.
- **`src/modules/orders/store.ts`**: `useOrdersStore` is spied on (`watchSearchOrders`, `restoreOrder`) and seeded (`addOrder`). Its cached orders are read back for assertions.
- **`src/modules/orders/tests/order-fixtures.ts`**: `anOrderListItem` builds the list rows.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore` registers modules before the router is built.
- **`tests/support/unit/mounted-vm.ts`**: `emitOn` fires the lookup's `found` event.
- **`tests/support/unit/fake-session.ts`**: `signInForTest` is the base for the sign-in helpers.
- **`tests/support/unit/orval-fixture-schema.ts`**: `contractResponse` builds the mocked `searchOrders` responses from the API's `SearchOrdersResponse` schema.
- **`tests/support/stub.ts`**: `asStub` casts partial stubs to the expected types.
- **`src/modules/orders/composables/use-order-hero.ts` and `tests/e2e/specs/journeys/ac7-delete-account-with-open-orders.cy.ts`**: no direct use is visible in the shown content.

## Notes
- `OrderReferenceSearch` is stubbed by name rather than mocked through the barrel. This tests the page's decision to render it and avoids the real HTTP call its setup would fire.
- The page decides nothing about delete controls from order status. It shows what the server's `actions` flags allow, and `deleteFlags` fakes those flags.
- Rows are stored as partial list items, so opening the list doesn't strip lines from an order the detail page already cached.
- In the `found` test, `OrderReferenceSearch` emits and does not navigate itself, because `payments` declares no `dependsOn` on `orders`. The orders page owns the `OrderEdit` route and does the push.
- The file has a stray doc comment about soft-deleted rows sitting directly above the `deleteFlags` docblock.
