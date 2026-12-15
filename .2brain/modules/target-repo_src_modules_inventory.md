---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/inventory/
files: 46
updated: 2026-12-14T15:18:32.544128+00:00
---

# src/modules/inventory/

## Purpose

The `inventory` module owns the admin-side stock ledger and the staff preorder board. It handles shelf counts, stock receipts and adjustments, the movement ledger, and backorder/preorder allowances. It also provides the product availability read (`GET /products/{id}/availability`) and the shelf count that `products` displays. It plugs into other modules through manifest slot contributions, so `products` never imports it.

## Key parts

- **Manifest and wiring** (`module.ts`, `routes.ts`, `index.ts`, `enums.ts`, `response-schemas.ts`)
  - `module.ts` is the default export (`satisfies AppModule`). It registers routes, navigation, onboarding tours, locale loaders, response-schema validation and slot contributions.
  - `routes.ts` declares two lazy-loaded pages: the stock ledger and the staff preorder board.
  - `index.ts` is the public barrel for sibling modules.
  - `enums.ts` re-exports `@api` runtime enums, because `.vue` files can't import `@api` directly.
  - `response-schemas.ts` holds the contract-validation rows for inventory operations.
- **Store** (`store.ts`): `useInventoryStore` covers the stock board, the movement ledger and preorder allowances. It wraps `useStructureRestApi`, and writes reload the affected views before they resolve.
- **Inventory screen components** (`components/`)
  - `StockBoard.vue` shows current shelf counts per product.
  - `MovementLedger.vue` is the filterable, paginated movement history and hosts the sweep action.
  - `StockMovementForm.vue` is instantiated once per `mode`, receipt or adjust.
  - `BackorderLimitDialog.vue` sets a product's backorder limit.
- **Preorder board** (`components/PreorderProductsTable.vue`, `domain/preorder-rows.ts`): the table joins the allowance (from `inventory`) with unit states (from `delivery`). `preorderRows` builds the union of products and leaves a missing half `undefined` rather than zero.
- **Slot contributions to other modules' views**
  - `AvailabilityWatcher.vue` goes into `availability-watch`.
  - `OpeningStockField.vue` goes into `product-create-extras`.
  - `InventoryTermsItem.vue` goes into `terms-sections`.
- **Composables** (`composables/`)
  - `use-watch-availability.ts` reads availability when ids change and when the tab regains focus. It is not a poll.
  - `use-stock-count.ts` publishes shelf counts to `products`, and only requests them for users with `read:StockLevel`.
  - `use-product-picker.ts` does search-as-you-type through `POST /products/search`.
- **Domain layer** (`domain/`): pure rules, lint-guarded to be free of Vue, Pinia, axios and tiers. It is exposed through `domain/index.ts`.
- **Tests** (`tests/`)
  - Vitest specs sit beside the code. Typed, schema-validated fixtures are in `inventory-fixtures.ts`.
  - There are i18n label guards for reasons and overview figures.
  - `tests/e2e/` holds Cypress specs for a11y, actions, visual regression, keyboard, preorders, resilience and roles. They are co-located so deleting the module also deletes its coverage.

## How it connects

- **`products`**: the strongest link. `products` owns the product views and forms, and `inventory` contributes into them through slots. Availability and stock counts are written into `products`' availability store, with `inventory` as the only writer. Product search goes through `searchProducts`, and the preorder table links to the product edit form for release dates.
- **`delivery`**: supplies the units-by-state read (`PreorderProductSummary`) that the preorder table joins with `inventory`'s allowances.
- **`orders`**: the preorder board hands off to the orders tab with a product filter (per `preorders-board-view.spec.ts`).
- **`account`**: `read:StockLevel`, product-update access and staff/role checks gate the stock and preorder views and the per-persona e2e coverage.
- **`locales`, `observability`, `infrastructure`**: locale loaders (en/it labels), resilience and logging checks, and shared REST and kernel plumbing. The file evidence only shows these in outline.
- **`cart`, `webhooks`**: listed as dependencies. The documented files show no concrete interaction with them.

## Where to start

- `module.ts`: shows everything the module contributes (routes, slots, navigation, schemas) in one place.
- `store.ts`: the core read/write logic that most components and composables use.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_inventory["src/modules/inventory/"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_delivery["src/modules/delivery/<br/>30 files"]
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
    m_src_modules_observability["src/modules/observability/<br/>36 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_src_modules_webhooks["src/modules/webhooks/<br/>38 files"]
    m_src_modules_inventory --- m_src_infrastructure
    m_src_modules_inventory --- m_src_modules_account
    m_src_modules_inventory --- m_src_modules_cart
    m_src_modules_inventory --- m_src_modules_delivery
    m_src_modules_inventory --- m_src_modules_locales
    m_src_modules_inventory --- m_src_modules_observability
    m_src_modules_inventory --- m_src_modules_orders
    m_src_modules_inventory --- m_src_modules_products
    m_src_modules_inventory --- m_src_modules_webhooks
    style m_src_modules_inventory stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_delivery|src/modules/delivery/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · [[target-repo_src_modules_observability|src/modules/observability/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_products|src/modules/products/]] · [[target-repo_src_modules_webhooks|src/modules/webhooks/]]

## Files
- `src/modules/inventory/components/AvailabilityWatcher.vue` — A renderless Vue component that reads product availability so a host product view can display it. The `inventory` module's manifest contributes it to the `availability-watch` slot. `products` owns the views and can't import `inventory` without a cycle, and the availability read (`GET /products/{id}/availability`) belongs to inventory. The answer flows back through `availability.ts` in `products`.
- `src/modules/inventory/components/BackorderLimitDialog.vue` — A dialog where staff set the maximum number of units of one product that may be owed at once (preorder or backorder). The number is absolute (`0` closes it) and may be below the quantity already outstanding. Existing orders stay and only new ones are refused, and the hint text says so. The dialog makes its own store call and shows a refusal inside itself.
- `src/modules/inventory/components/InventoryTermsItem.vue` — A small Vue component that supplies the inventory module's contribution to the red box on the terms page: the preorder limit. It is contributed to the `terms-sections` slot as list items, so a build without the `inventory` module lists none of it. It holds only a description of the legal text the operator must write, not the final text.
- `src/modules/inventory/components/MovementLedger.vue` — The "movement ledger" tab of the inventory screen. It lists every stock transition newest-first, filterable by product and reason and paginated. It also hosts the sweep action, which expires stale reservation holds. It reads and writes through `useInventoryStore` directly. Filters are local refs, and the ledger is re-fetched whenever they or the page change.
- `src/modules/inventory/components/OpeningStockField.vue` — The opening-stock input of the product create form. The inventory module contributes it to the `product-create-extras` slot through its manifest, so the products module owns the form and never imports inventory. Stock is not a product field, so the create body carries none. The field instead asks the form to run a step once the product exists, and that step books the count through the inventory store.
- `src/modules/inventory/components/PreorderProductsTable.vue` — The first tab of the preorder board. It shows one row per product sold as a preorder. Each row joins two reads by product. The first is the product's allowance (limit, outstanding, left) from `inventory`. The second is where its units stand (waiting, allocated, shipped, canceled, late) from `delivery`. "Outstanding" means units still owed, not units sold, so it falls when stock is allocated. A row can link to the product's edit form, which is the only place a release date can be moved. The table doesn't preview what a later date would do to buyers who already paid.
- `src/modules/inventory/components/StockBoard.vue` — The "stock board" tab of the inventory page. It shows current shelf counts, one row per product, with on-hand, reserved, available, backorder limit and backordered figures. It can be filtered to low-availability products only. It reads from the inventory store directly. Its history button only emits an event, because the parent view owns jumping the ledger to that product.
- `src/modules/inventory/components/StockMovementForm.vue` — A form for the two inventory counter writes: a **receipt** (strictly positive quantity) and an **adjustment** (signed, non-zero delta). The component is instantiated once per `mode` instead of using a runtime sign toggle, so a mis-click cannot turn a delivery into a correction. It validates input, calls the inventory store, and reports the outcome.
- `src/modules/inventory/composables/use-product-picker.ts` — Provides search-as-you-type product options for inventory pickers (`StockMovementForm`, `MovementLedger`). It queries `POST /products/search` through `searchProducts` instead of the products store's unpaged `listProducts()` cache, which only holds the first page, so products beyond roughly the first ten were unreachable from a `v-select`.
- `src/modules/inventory/composables/use-stock-count.ts` — A Vue composable that fetches the shelf count for products on screen and publishes it to the `products` module, so the product page can show it beside the availability signal. It only makes requests for users holding `read:StockLevel`. Everyone else makes no request.
- `src/modules/inventory/composables/use-watch-availability.ts` — Reads the availability of the products a screen shows and keeps it current. It reads when the product ids change, and again when the shopper returns to the tab (window `focus`, or `visibilitychange` to a non-hidden state). It is not a poll. Results are written to the `products` module's availability store, and `inventory` is the only writer because it owns the backend read.
- `src/modules/inventory/domain/index.ts` — Public entry point (barrel) of the inventory module's domain layer. Its module doc says this layer holds pure rules and is lint-guaranteed to be free of Vue, Pinia, axios and every tier. The file only re-exports from a sibling file, and the doc points to `docs/understand/domain-layer.md`.
- `src/modules/inventory/domain/preorder-rows.ts` — Builds the rows for the preorder board's product table. The table joins two separate reads by product: the allowance (`PreorderLevel`, from `inventory`) and the units by state (`PreorderProductSummary`, from `delivery`). Either read can lack a product the other has, so the table lists the union. A missing half stays absent (`undefined`) and is never treated as zero.
- `src/modules/inventory/enums.ts` — Re-exports runtime enum constants from the generated API (`@api`) for the inventory module. `.vue` files may not import `@api` directly, so templates that branch on these enums get them through this file and the module barrel.
- `src/modules/inventory/index.ts` — Public barrel for the inventory module. It lists everything sibling modules may import from inventory: enums, the store, composables, domain exports, and selected Vue components. Sibling modules should import from here rather than reaching into internal files.
- `src/modules/inventory/module.ts` — Module manifest for the inventory domain. It is the default export, typed with `satisfies AppModule`, and registers the domain with the kernel registry. It bundles routes, navigation entries, onboarding tours, response-schema validation, locale loaders and component slot contributions. The module covers the admin-side stock ledger and the preorder board.
- `src/modules/inventory/response-schemas.ts` — Declares the response-schema rows for the `inventory` backend module. These rows cover every operation that the generated route table (derived from `openapi.yaml`'s `x-module` stamps) attributes to `inventory`. They drive contract validation of inventory API responses.
- `src/modules/inventory/routes.ts` — Route table for the inventory domain. It declares two lazy-loaded pages, the stock ledger and the staff preorder board. Each view's bundle loads only when its page is navigated to.
- `src/modules/inventory/store.ts` — Pinia store (`useInventoryStore`) for the inventory domain: the stock board (per-product shelf counts), the stock-movement ledger, and preorder allowances. It wraps `useStructureRestApi` for shared loading bookkeeping. Writes reload the affected views before resolving, so callers never see counters the views haven't caught up with.
- `src/modules/inventory/tests/availability-fetch.spec.ts` — Vitest spec for `fetchAvailability`, the function that reads product availability from the server and writes it to the products module's availability store (the "kernel port"). It covers batching, deduplication, freshness-based skipping, the difference between a product that was never asked about and one the server omitted, and failure handling.
- `src/modules/inventory/tests/availability-watcher.spec.ts` — Vitest spec for `AvailabilityWatcher.vue`, the renderless component a product view renders from the `availability-watch` slot. It checks that the component reads availability for the ids it is given, and reads the shelf count only when the host asks for it.
- `src/modules/inventory/tests/backorder-limit-dialog.spec.ts` — Vitest spec for `BackorderLimitDialog.vue`, the dialog where staff set one product's backorder limit (or no limit). It mounts the real component with `v-dialog` stubbed and the store's `setLimit` spied. It covers the initial field value, the value that gets saved, and how a refusal is handled.
- `src/modules/inventory/tests/e2e/a11y.cy.ts` — Cypress e2e spec that declares which of the inventory module's routes get an accessibility sweep. It is co-located with the module so that deleting the module also deletes its a11y coverage, rather than leaving a central route list that names routes the app no longer serves. The file only supplies the route list. The sweep logic lives elsewhere.
- `src/modules/inventory/tests/e2e/actions.cy.ts` — Cypress e2e spec for the inventory module's action scenarios, declared as a table and executed by the shared `actionTable` runner. It covers two things. The first is empty states for three list screens. The second is error recovery for the stock receipt and stock adjustment forms: the form stays open and keeps the typed values, and a retry succeeds.
- `src/modules/inventory/tests/e2e/inventory.visual.cy.ts` — Cypress visual-regression spec for the inventory module's single screen, the ledger. It is the module's "screen list": it declares which routes, viewports and ready-selectors to capture. The shared sweep helper does the actual work. Baselines are stored in `__snapshots__/` next to this file, so removing the module also removes its baselines.
- `src/modules/inventory/tests/e2e/keyboard.cy.ts` — A Cypress end-to-end test that checks the keyboard behavior of the stock board's preorder-allowance dialog. The dialog is a modal that follows the WAI-ARIA Dialog pattern. Focus moves into it on open. Tab stays inside it. Escape closes it without writing anything. Focus returns to the button that opened it. The warehouse account is the one that sets allowances.
- `src/modules/inventory/tests/e2e/preorders.cy.ts` — A Cypress end-to-end spec for the staff preorder board at `/en/sales/preorders`, run against the real backend. It checks that the page puts the right views on screen: the two tabs, the filters on the second tab, the tab kept in the URL, and the redirect of non-staff users. It does not test which orders count as late. The backend's own tests cover that rule. The file is typed and linted, and the live e2e pass runs it.
- `src/modules/inventory/tests/e2e/resilience.cy.ts` — Cypress end-to-end spec that holds the inventory module's share of the shell's resilience sweep (a central spec at `tests/e2e/specs/resilience.cy.ts`, named in the header comment). It checks that the stock board and the preorder board render, log nothing unexpected, and fit the viewport for staff users. Per its header comment, it names no value, for the reason the central file gives.
- `src/modules/inventory/tests/e2e/roles.cy.ts` — A Cypress end-to-end spec that checks role-based access for the inventory module. For each persona, the browser's behavior (menu entries, page visibility, buttons) must match what that persona's own permission rules say. It is co-located with the module, so deleting the module also deletes its sweep. It holds only the case list. The sweep logic lives in a shared helper.
- `src/modules/inventory/tests/figure-labels-i18n.spec.ts` — A Vitest spec that guards against missing i18n labels for the totals the `inventory` module adds to the admin overview. `AdminOverviewTab.vue` falls back to the raw key when a total has no label, so this test fails first if a `figure.inventory.*` label is missing in either locale. The totals correspond to the backend keys `inventory.lowStock` and `inventory.unitsReserved`.
- `src/modules/inventory/tests/inventory-fixtures.ts` — Provides typed test-data factories for the inventory module's specs: a stock-board row (`InventoryLevel`) and a preorder allowance row (`PreorderLevel`). Each factory builds a default object, merges in caller overrides, and validates the result against the generated API response schema. Test data therefore can't drift from the API contract.
- `src/modules/inventory/tests/movement-ledger.spec.ts` — Vitest component spec for `MovementLedger.vue`. It checks how the ledger names products by title, fetching missing titles in one batched `POST /products/search` instead of showing raw ids. It also checks preorder movement display, URL-driven filters and paging, the sweep button, and the failed-load retry flow.
- `src/modules/inventory/tests/opening-stock-field.spec.ts` — Vitest spec for `OpeningStockField`, the opening-stock input that the product create form hosts through its `product-create-extras` slot. Stock isn't a product field, so the component registers an "after create" step with the form. That step books the typed count through the inventory store once the product exists. The spec checks that access is gated on the stock key and that failures can't undo the product creation.
- `src/modules/inventory/tests/preorder-products-table.spec.ts` — Vitest component spec for `PreorderProductsTable.vue`, the first tab of the preorders board. It stubs the two reads at the HTTP transport and checks the joined result on screen: the allowance numbers, the non-zero state counts, the "show orders" hand-off, and a release-date link shown only to users who can update products.
- `src/modules/inventory/tests/preorder-rows.spec.ts` — Vitest spec for `preorderRows`, the function that builds the preorder board's rows. It joins the allowance reads (levels) and the units-by-state reads (summaries) into one row per product, leaves a missing half absent rather than zero, and sorts the worst products first.
- `src/modules/inventory/tests/preorders-board-view.spec.ts` — Vitest spec for the staff preorder board page (`PreordersBoard.vue`). It covers which tabs a viewer sees based on abilities, how the selected tab and product filter are read from and written to the URL, and the hand-off from the products tab to the orders tab. The two tab bodies are stubbed, so only the page's own logic is tested.
- `src/modules/inventory/tests/reason-labels-i18n.spec.ts` — A Vitest regression test that checks every `StockMovementReason` value from the API contract has an `inventory-page.reason-*` i18n label in both the `en` and `it` locales. `MovementLedger.vue`'s filter and ledger rows use this key pattern. `restock` once shipped in the enum without a label, so the UI showed the raw key.
- `src/modules/inventory/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` and `meta.can` values declared by each inventory route. It checks the module's own route records directly, so it needs neither the locale prefix nor the rest of the app. Each expected value is written out by hand instead of derived. That way a route that quietly loses `meta.access` can't pass as a public one. The router spec proves enforcement is attached. This spec proves the declarations exist.
- `src/modules/inventory/tests/stock-board.spec.ts` — Vitest component spec for `StockBoard.vue`. It covers the preorder (backorder) columns, the permission-gated backorder-limit control, and how the board behaves when loading stock levels fails.
- `src/modules/inventory/tests/stock-movement-form.spec.ts` — Vitest spec that mounts the real `StockMovementForm.vue` once per `mode` (`receipt` and `adjust`) to show the two schema branches differ. A receipt refuses a non-positive amount. An adjustment refuses a zero delta but passes a negative one through unchanged.
- `src/modules/inventory/tests/store.spec.ts` — Unit spec for the inventory Pinia store (`useInventoryStore`), with the HTTP transport mocked. It pins three behaviours: reads replace the whole list with what the API answered; writes reload the views they changed before answering; and the order of those reloads is asserted (the movements ledger reloads before the levels board).
- `src/modules/inventory/tests/use-product-picker.spec.ts` — Unit tests for the `useProductPicker` composable (search-as-you-type product list plus `pin()`) and the `useProductPickerPin` helper. The composable is shared by `StockMovementForm` and `MovementLedger`. Only `orvalMutator` is mocked. The real `@api` layer stays in place, so the tests check the request shape that `searchProducts` actually builds.
- `src/modules/inventory/tests/use-stock-count.spec.ts` — Vitest spec for the `useStockCount` composable. It checks that the shelf count is fetched and recorded only for users holding the `read:StockLevel` permission, and that failures are handled quietly.
- `src/modules/inventory/tests/use-watch-availability.spec.ts` — Vitest spec for the `useWatchAvailability` composable. It checks that availability is read when the ids on screen change and when the shopper returns to the tab. It also checks that listening stops with the host component, that a failed read neither throws nor wipes what is already shown, and that a change of viewer resets the cached answers.
- `src/modules/inventory/views/InventoryLedger.vue` — Admin-side inventory page that puts the stock board and the movement ledger on one screen (no tabs). The point is that a write, such as receiving a delivery, shows up in both places at once. The board rises while the row explaining it appears in the ledger. The page does no arithmetic of its own, because `available` is derived server-side.
- `src/modules/inventory/views/PreordersBoard.vue` — The staff preorder board page. It has two tabs over data the backend already holds: "Products" (allowance and units by state per product) and "Fulfillment orders" (one row per fulfillment order, with the Late and Due-soon filters). The tab and the product filter are stored in the URL query (`?tab=`, `?productId=`), so links and reloads open the same view. The page itself needs only `display:Order`.

---
[[target-repo_INDEX|← target-repo index]]
