---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/delivery/
files: 30
updated: 2026-12-14T15:18:21.533535+00:00
---

# src/modules/delivery/

## Purpose

The `delivery` module covers shipping methods, fulfillment orders, and shipments. It supplies the Vue components, Pinia store, and pure shipping rules that other modules mount. It also holds the preorder board's fulfillment data. It has no routes of its own. The server decides which actions are allowed. The UI shows controls based on the `actions` flags on each record and does not re-derive lifecycle rules.

## Key parts

- **Store (`store.ts`)**: `useDeliveryStore` is the Pinia setup store. It holds shipping methods, an order's fulfillment orders and shipments, and the preorder board data. Each action wraps one API call in `fetchAny` from `useStructureRestApi`. Writes re-read the order's fulfillment afterwards.
- **Order-page shipping UI (`components/`)**:
  - `ShipmentPanel.vue` is the order page's shipping section. It lists the fulfillment-order cards, shows the "arrives in N shipments" line, and offers a "Mark in progress" control when the parent passes `canStart`.
  - `FulfillmentOrderCard.vue` shows one fulfillment order, with its status, lines, and shipments.
  - `ShipmentRow.vue` shows one shipment and its staff controls.
  - Staff dialogs: `ShipItemsDialog.vue`, `HoldDialog.vue`, and `ReportLostDialog.vue`. Each makes its own store call and reports the outcome in place.
- **Cart and display helpers**: `ShippingSelector.vue` is the cart's radio group of already-priced options. It exposes whether the chosen method needs an address, and the ship-to country list, through `defineModel`. `ShippingMethodName.vue` turns a method id into a readable name. Orders freeze the id, so anything showing a method to a person should use this component.
- **Preorder board**: `PreorderFulfillmentTable.vue` is the board's second tab. The server evaluates the Late and Due-soon filters. `composables/use-preorder-summaries.ts` gives consumers a read-only view of per-product preorder units by state.
- **Terms page**: `DeliveryTermsItem.vue` is contributed to the `terms-sections` slot, so a build without this module lists nothing for it.
- **Domain (`domain/`)**: `ship-lines.ts` holds pure helpers. They decide what a ship dialog may send and how many shipments an order arrives in. The layer is lint-guaranteed free of Vue, Pinia, and axios. The server still re-checks every limit.
- **Wiring**:
  - `module.ts` is the `AppModule` manifest. It registers response schemas, locale loaders, the terms slot component, and dev-only doc blocks.
  - `response-schemas.ts` collects the operations that the generated route table attributes to `delivery`.
  - `enums.ts` re-exports generated API enums, because `.vue` files may not import `@api` directly.
  - `index.ts` is the public barrel. It deliberately allows unused exports.
- **Tests (`tests/`)**: Vitest specs sit beside each component, the store, and the domain helpers. `delivery-fixtures.ts` has typed factories validated against the generated API schemas. `e2e/actions.cy.ts` is a Cypress spec for the failure paths of shipping and holding.

## How it connects

- **`orders`, `cart`, `products`, `shop`, `inventory`**: These are connected in the dependency graph. Other modules consume delivery through the `index.ts` barrel rather than importing the store directly. For example, `ShippingSelector` lets the cart read the selected method's facts without importing the delivery store. `ShipmentPanel` is the shipping corner of an order page.
- **`inventory`**: `inventory` depends on `delivery`. For that reason the preorder summary fixture lives here and not in `inventory`. The preorder board's product tab also consumes `use-preorder-summaries`, and passes a product filter to `PreorderFulfillmentTable`.
- **`src/infrastructure/` and the repository root**: The store uses the toolkit's `useStructureRestApi` and the generated API (`@api`). Response schemas and the route table come from `openapi.yaml`'s `x-module` stamps.

## Where to start

- `index.ts`: This shows exactly what the module exposes to sibling modules.
- `store.ts`: Read this next for the API calls and data the components rely on. After that, read `components/ShipmentPanel.vue` and `FulfillmentOrderCard.vue` for the main UI flow.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_delivery["src/modules/delivery/"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_src_modules_shop["src/modules/shop/<br/>22 files"]
    m_src_modules_delivery --- m_src_infrastructure
    m_src_modules_delivery --- m_src_modules_cart
    m_src_modules_delivery --- m_src_modules_inventory
    m_src_modules_delivery --- m_src_modules_orders
    m_src_modules_delivery --- m_src_modules_products
    m_src_modules_delivery --- m_src_modules_shop
    style m_src_modules_delivery stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_inventory|src/modules/inventory/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_products|src/modules/products/]] · [[target-repo_src_modules_shop|src/modules/shop/]]

## Files
- `src/modules/delivery/components/DeliveryTermsItem.vue` — A small Vue component that supplies the "delivery" entry in the red box on the terms page. It is contributed to the `terms-sections` slot as a list item, so a build without the `delivery` module lists nothing for it. It holds only a description of the legal text the operator must write, not the text itself.
- `src/modules/delivery/components/FulfillmentOrderCard.vue` — A card for one fulfillment order, meaning the group of order lines that ship together, laid out like Shopify's admin. It shows the status, hold reason and notices, expected and promised dates, per-line progress (shipped, canceled, remaining), and the shipments cut from the order. Buttons are shown only when the record's own `actions` flags allow them. The server is the authority and refuses actions that don't apply.
- `src/modules/delivery/components/HoldDialog.vue` — A dialog that lets staff place a single fulfillment order on hold. Staff choose a reason and may add an internal note and a separate message for the buyer. The component makes the store call itself and reports success or failure in place.
- `src/modules/delivery/components/PreorderFulfillmentTable.vue` — The second tab of the preorder board. It lists fulfillment orders made from preorders, one row per order, showing the buyer, products, paid/agreed/expected dates, state and last notice. It offers filters for state, "Late" and "Due soon", plus a product filter passed in from the neighbouring products tab. Late and due-soon are evaluated by the server and are not recomputed in the component.
- `src/modules/delivery/components/ReportLostDialog.vue` — A dialog for staff to report a shipment as lost or damaged in transit. It collects a reason, an optional staff-only note, and an optional message that is shown to the buyer and mailed to them. The dialog makes the store call itself and reports the outcome in place, with a toast on success and an inline error on failure.
- `src/modules/delivery/components/ShipItemsDialog.vue` — A dialog that lets staff cut a shipment from a single fulfillment order. They choose a quantity for each line that can still ship (defaulting to everything remaining) and optionally enter a tracking code. The dialog makes the ship call itself and reports the outcome in place. The server re-checks every limit, so the form only prevents obviously impossible input.
- `src/modules/delivery/components/ShipmentPanel.vue` — The "shipping corner" of an order page. It lists the order's fulfillment orders as cards (each with its own shipments), shows an "arrives in N shipments" line when relevant, and offers one order-level control: "Mark in progress", shown only when the parent passes `canStart`. All other controls live on the cards, driven by each record's own `actions`. The panel derives no lifecycle rules itself.
- `src/modules/delivery/components/ShipmentRow.vue` — Renders one shipment inside a fulfillment order's card. It shows the shipment's number, status, tracking code, lines, dates, and lost-parcel details. It also offers the staff controls that the shipment's own `actions` flags allow: correct the tracking code inline, mark it delivered, or report it lost or damaged. Controls come from the server-provided `actions`, and the component does not re-derive those rules.
- `src/modules/delivery/components/ShippingMethodName.vue` — A small Vue component that renders a shipping method's human-readable name from its stable id (e.g. `standard` → "Standard"). Orders freeze the method id, so anything showing a method to a person should go through this component instead of printing the id. If the deployment has no translation for a method, the id itself is shown rather than a raw translation key.
- `src/modules/delivery/components/ShippingSelector.vue` — A Vue single-file component that renders the cart's shipping choice as a radio group, one radio per already-priced option supplied by the cart. It also exposes whether the selected method needs an address and the deployment's ship-to country list to its parent through `defineModel` bindings. It exists so the cart can read these facts without importing the delivery store directly.
- `src/modules/delivery/composables/use-preorder-summaries.ts` — A composable that exposes the preorder units of every product by state. It feeds the product table of the preorder board, whose data lives in the `delivery` module. It is a composable rather than direct store access so that a consumer gets only the read it needs, not a wider way into the module's write actions.
- `src/modules/delivery/domain/index.ts` — Public barrel for the delivery module's domain layer. It re-exports the pure shipping rules from `./ship-lines` so other code imports from one entry point. Per its module doc, the layer is lint-guaranteed free of Vue, Pinia, axios and every tier. It points to `docs/understand/domain-layer.md` for background.
- `src/modules/delivery/domain/ship-lines.ts` — Pure helpers behind the delivery panels. They decide what a ship dialog may send and how many shipments an order arrives in. The server still re-checks every limit (`DELIVERY_LINES_INVALID`). These helpers only keep the form from asking for the impossible and spare the page from counting by hand.
- `src/modules/delivery/enums.ts` — Re-exports the runtime enum constants that the delivery module's templates branch on, taken one at a time from the generated API (`@api`). It exists because a `.vue` file may not import `@api` itself, so components get these enums through this file instead.
- `src/modules/delivery/index.ts` — Public barrel for the delivery module. It defines everything a sibling module may import from delivery: enums, the store, a composable, domain exports, and the shared Vue components. Its header comment says unused exports are deliberately allowed, because a missing export would lead the next author to copy the logic.
- `src/modules/delivery/module.ts` — App-module manifest for the `delivery` module (shipping methods and shipments). It is a plain object satisfying `AppModule` that registers response schemas, locale loaders, a terms-page slot component, and dev-only doc blocks. The module has no routes: its UI is components mounted by other modules.
- `src/modules/delivery/response-schemas.ts` — Declares the response-schema rows for the `delivery` backend module. It collects every operation that the generated route table (derived from `openapi.yaml`'s `x-module` stamps) attributes to `delivery`, so that response-envelope validation can run for the endpoints this module calls.
- `src/modules/delivery/store.ts` — Defines `useDeliveryStore`, the Pinia setup store for the delivery module. It holds shipping methods, the fulfillment orders and shipments of an order, and the preorder board data. Each action wraps one API call in `fetchAny` from the toolkit's `useStructureRestApi` so loading is tracked in one place.
- `src/modules/delivery/tests/delivery-fixtures.ts` — Typed factory functions that build valid test data for the delivery module: fulfillment orders, shipments, and the preorder board's rows and summaries. Each factory validates its default body against the generated API response schema, in the same way as the factories in `tests/support/unit/fixtures.ts`. The preorder summary lives here instead of in `inventory` because `inventory` depends on `delivery`.
- `src/modules/delivery/tests/e2e/actions.cy.ts` — Cypress e2e spec for the delivery module's fulfillment screen failure paths. It declares two table rows for the shared `actionTable` runner. Each row checks that a server fault on shipping or holding a group keeps the dialog open with the typed input, shows the error alert, and lets a retry succeed.
- `src/modules/delivery/tests/fulfillment-order-card.spec.ts` — Vitest spec for `FulfillmentOrderCard.vue`, the per-fulfillment-order card. It mounts the real component with the delivery store's write methods spied on. It covers what each status shows, that every staff button comes from the record's own `actions`, and that a successful move is reported to the page. The dialogs' own forms are tested in `ship-items-dialog.spec.ts`.
- `src/modules/delivery/tests/hold-dialog.spec.ts` — Vitest unit spec for `HoldDialog.vue`, the dialog staff use to place a fulfillment order on hold. It mounts the real component with `v-dialog` stubbed inline and the store's `hold` action spied. It checks that no hold is sent without a reason, that `awaiting_stock` is never offered, how the note and buyer message are sent, and that a refusal stays in the dialog.
- `src/modules/delivery/tests/preorder-fulfillment-table.spec.ts` — Vitest component spec for `PreorderFulfillmentTable.vue`, the second tab of the delivery board. The store's read is spied, so the tests cover what the table asks the server for (the Late and Due-soon filters are passed through as server rules, never recomputed) and what each row displays: state, late flag, slip, deadline, and who canceled.
- `src/modules/delivery/tests/report-lost-dialog.spec.ts` — Vitest unit spec for `ReportLostDialog.vue`, the dialog staff use to report a parcel lost or damaged. It mounts the real component with `v-dialog` stubbed inline and the store's `markLost` spied. It checks that a reason is required, which reasons are offered, how the note and buyer message are trimmed and sent, and how a refusal is handled.
- `src/modules/delivery/tests/ship-items-dialog.spec.ts` — Vitest spec for `ShipItemsDialog.vue`, the dialog staff use to cut a shipment from a fulfillment order. It mounts the real component with `v-dialog` stubbed to render inline and the store's `ship` action spied, so only the dialog's behavior is exercised. The line arithmetic is deliberately left to `ship-lines.spec.ts`.
- `src/modules/delivery/tests/ship-lines.spec.ts` — Vitest unit tests for the pure helpers behind the ship dialog and the "arrives in N shipments" line. Each case covers a way the entered quantities or the record counts can disagree with what the server would accept.
- `src/modules/delivery/tests/shipment-panel.spec.ts` — Vitest spec for `ShipmentPanel.vue`, the shipping section of the order page. It mounts the real panel and the real cards under it, with only the delivery store's fetches stubbed. It covers the panel's own logic: which cards render for the order, the "arrives in N shipments" line, the order-level "start fulfillment" action, and the re-fetch when `orderId` changes. The cards' buttons, the store calls and the backend's eligibility rules are tested elsewhere (`fulfillment-order-card.spec.ts`, `store.spec.ts`, the backend).
- `src/modules/delivery/tests/shipment-row.spec.ts` — Vitest spec for `ShipmentRow.vue`, which renders one shipment and its staff controls. It mounts the real component with Vuetify and i18n (English locale), and spies on the delivery store's write actions. It checks what the row displays and that each control appears only when the shipment's own `actions` flags allow it. It also checks that a refused action is shown in place instead of being passed to the page.
- `src/modules/delivery/tests/shipping-selector.spec.ts` — Vitest spec for the `ShippingSelector.vue` component, the cart's shipping-method picker. It covers only the component's own logic. That means it renders one radio per already-priced `options` entry, and it still fetches the shared methods list once on mount. The fetch itself is tested in `src/modules/delivery/tests/store.spec.ts`.
- `src/modules/delivery/tests/store.spec.ts` — Unit spec for the delivery Pinia store (`useDeliveryStore`). It mocks the HTTP transport (`orvalMutator`) with canned responses and pins these behaviors: the methods list mirrors the API; the fulfillment read fills both lists, and empty lists are a valid answer; every write sends the body the contract accepts and then re-reads the order's fulfillment; failures still reject.

---
[[target-repo_INDEX|← target-repo index]]
