---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/delivery/
files: 30
updated: 2026-12-19T12:39:07.099287+00:00
---

# src/modules/delivery/

## Purpose

The `delivery` module covers shipping methods, fulfillment orders and shipments. It is made up of components and a Pinia store. It has no routes and no navigation, so other modules mount its pieces. Staff can ship, hold, mark delivered and report lost or damaged from an order page. Buyers pick a shipping method in the cart. The module also supplies the preorder board's fulfillment data.

## Key parts

- **Store** (`store.ts`): `useDeliveryStore` holds shipping methods, an order's fulfillment orders and shipments, and the preorder board data. Each action wraps one API call in `fetchAny`. Every write re-reads the order's fulfillment afterward.
- **Order page shipping UI** (`components/`):
  - `ShipmentPanel.vue` is the order page's shipping section. It lists `FulfillmentOrderCard.vue` cards and shows an "arrives in N shipments" hint.
  - `ShipmentRow.vue` renders one shipment inside a card.
  - Staff dialogs: `ShipItemsDialog.vue`, `HoldDialog.vue` and `ReportLostDialog.vue`. Each makes its own store call and reports the outcome in place.
  - Buttons are driven by the server-provided `actions` flags. The components don't re-derive lifecycle rules.
- **Cart and display helpers**:
  - `ShippingSelector.vue` renders the cart's priced options as a radio group. It exposes "needs address" and the ship-to country list through `defineModel`, so the cart doesn't import the store.
  - `ShippingMethodName.vue` turns a stored method id into a readable name, and falls back to the id itself if there is no translation.
- **Preorder board**: `PreorderFulfillmentTable.vue` is the board's second tab. `composables/use-preorder-summaries.ts` gives consumers a read-only view of preorder units by state. Late and due-soon are evaluated by the server.
- **Terms page**: `DeliveryTermsItem.vue` is a placeholder for the operator's legal text. It goes into the `terms-sections` slot, so builds without this module don't list it.
- **Domain** (`domain/`): `ship-lines.ts` holds pure helpers. They decide what a ship dialog may send and how many shipments an order arrives in. The layer is lint-guaranteed free of Vue, Pinia and axios. The server still re-checks every limit.
- **Module wiring**:
  - `module.ts` is the `AppModule` manifest. It registers response schemas, locale loaders, the terms slot item and dev-only doc blocks.
  - `response-schemas.ts` collects the response-schema rows for operations attributed to `delivery`.
  - `enums.ts` re-exports generated API enums, because `.vue` files may not import `@api` directly.
  - `index.ts` is the public barrel. Unused exports are deliberately allowed.
- **Tests** (`tests/`): Vitest specs for the store, components and domain helpers, plus `delivery-fixtures.ts` for typed, schema-validated factories. `tests/e2e/actions.cy.ts` covers the failure paths of shipping and holding.

## How it connects

- **`cart`**: the cart supplies priced options to `ShippingSelector.vue` and reads the selected method's facts through its bindings.
- **`orders`**: the order page mounts `ShipmentPanel.vue`. `ShippingMethodName.vue` is meant for any place that shows a method frozen on an order.
- **`inventory`**: `inventory` depends on `delivery`. The preorder summary fixture lives here for that reason. The preorder board's product table reads data through `use-preorder-summaries`.
- **`products`** and **`shop`**: both are listed as connected in the dependency graph. The preorder board's product-filter handoff comes from the neighbouring products tab. The evidence here doesn't say more about either link.
- **`src/infrastructure/`**: provides what the store uses, including `fetchAny` from `useStructureRestApi` and the HTTP transport `orvalMutator`. The generated API and response-envelope validation also come from this layer.
- **`scripts/audit/`** and the repository root are connected in the graph. The evidence doesn't describe how.

Other modules should import only from `index.ts`.

## Where to start

- `index.ts`: shows exactly what the module exposes to siblings.
- `store.ts`: all reads and writes go through it, so it shows how the data flows.
- After those, read `components/ShipmentPanel.vue` and `components/FulfillmentOrderCard.vue` to see the staff-facing UI.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_delivery["src/modules/delivery/"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_src_modules_shop["src/modules/shop/<br/>22 files"]
    m_src_modules_delivery --- m_scripts_audit
    m_src_modules_delivery --- m_src_infrastructure
    m_src_modules_delivery --- m_src_modules_cart
    m_src_modules_delivery --- m_src_modules_inventory
    m_src_modules_delivery --- m_src_modules_orders
    m_src_modules_delivery --- m_src_modules_products
    m_src_modules_delivery --- m_src_modules_shop
    style m_src_modules_delivery stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_inventory|src/modules/inventory/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_products|src/modules/products/]] · [[target-repo_src_modules_shop|src/modules/shop/]]

## Files
- `src/modules/delivery/components/DeliveryTermsItem.vue` — A small Vue component that contributes the "delivery" entry to the red box on the terms page. It is meant to be supplied to the `terms-sections` slot as a list item, so a build without the `delivery` module doesn't list it. It holds a placeholder describing the legal text the operator must write. It does not hold the legal text itself.
- `src/modules/delivery/components/FulfillmentOrderCard.vue` — A card for one fulfillment order, meaning a group of order lines that leave together, laid out like Shopify's admin. It shows the status, hold information, promised and expected dates, per-line progress (shipped, canceled, remaining) and the shipments cut from it. It also provides the action buttons the server allows. The component only informs the buyer and asks them nothing.
- `src/modules/delivery/components/HoldDialog.vue` — A dialog that lets staff place a single fulfillment order on hold. Staff choose a reason and may add an internal note and a separate message for the buyer. The component makes the store call itself and reports success or failure in place.
- `src/modules/delivery/components/PreorderFulfillmentTable.vue` — The second tab of the preorder board. It lists fulfillment orders made from preorders, one row per order, showing the buyer, products, paid/agreed/expected dates, state and last notice. It offers filters for state, "Late" and "Due soon", plus a product filter passed in from the neighbouring products tab. Late and due-soon are evaluated by the server and are not recomputed in the component.
- `src/modules/delivery/components/ReportLostDialog.vue` — A dialog for staff to report a shipment as lost or damaged in transit. It collects a reason, an optional staff-only note, and an optional message that is shown to the buyer and mailed to them. The dialog makes the store call itself and reports the outcome in place, with a toast on success and an inline error on failure.
- `src/modules/delivery/components/ShipItemsDialog.vue` — A dialog that lets staff cut a shipment from a single fulfillment order. They choose a quantity for each line that can still ship (defaulting to everything remaining) and optionally enter a tracking code. The dialog makes the ship call itself and reports the outcome in place. The server re-checks every limit, so the form only prevents obviously impossible input.
- `src/modules/delivery/components/ShipmentPanel.vue` — The shipping section of an order page. It lists the order's fulfillment orders as cards, each with its own shipments. It shows an "arrives in N shipments" hint when there are several. It also offers the one order-level control, "Mark in progress", which appears when the order's own `actions.process` allows it. Every other control lives on the record it acts on. The panel itself derives no lifecycle rules.
- `src/modules/delivery/components/ShipmentRow.vue` — Renders one shipment inside a fulfillment order's card: its lines, status, tracking code, dates, and any lost/redirect details. It also offers the staff controls that the shipment's own `actions` flags allow: correct the tracking code inline, mark delivered, or report lost/damaged. Controls come from the server-provided `actions`, not from rules re-derived in the component.
- `src/modules/delivery/components/ShippingMethodName.vue` — A small Vue component that renders a shipping method's human-readable name from its stable id (e.g. `standard` → "Standard"). Orders freeze the method id, so anything showing a method to a person should go through this component instead of printing the id. If the deployment has no translation for a method, the id itself is shown rather than a raw translation key.
- `src/modules/delivery/components/ShippingSelector.vue` — A Vue single-file component that renders the cart's shipping choice as a radio group, one radio per already-priced option supplied by the cart. It also exposes whether the selected method needs an address and the deployment's ship-to country list to its parent through `defineModel` bindings. It exists so the cart can read these facts without importing the delivery store directly.
- `src/modules/delivery/composables/use-preorder-summaries.ts` — A composable that exposes the preorder units of every product by state. It feeds the product table of the preorder board, whose data lives in the `delivery` module. It is a composable rather than direct store access so that a consumer gets only the read it needs, not a wider way into the module's write actions.
- `src/modules/delivery/domain/index.ts` — Public barrel for the delivery module's domain layer. It re-exports the pure shipping rules from `./ship-lines` so other code imports from one entry point. Per its module doc, the layer is lint-guaranteed free of Vue, Pinia, axios and every tier. It points to `docs/understand/domain-layer.md` for background.
- `src/modules/delivery/domain/ship-lines.ts` — Pure helpers behind the delivery panels. They decide what a ship dialog may send and how many shipments an order arrives in. The server still re-checks every limit (`DELIVERY_LINES_INVALID`). These helpers only keep the form from asking for the impossible and spare the page from counting by hand.
- `src/modules/delivery/enums.ts` — Re-exports the runtime enum constants that the delivery module's templates branch on, taken one at a time from the generated API (`@api`). It exists because a `.vue` file may not import `@api` itself, so components get these enums through this file instead.
- `src/modules/delivery/index.ts` — Public barrel for the delivery module. It defines everything a sibling module may import from delivery: enums, the store, a composable, domain exports, and the shared Vue components. Its header comment says unused exports are deliberately allowed, because a missing export would lead the next author to copy the logic.
- `src/modules/delivery/module.ts` — App-module manifest for the `delivery` module (shipping methods and shipments). It is a plain object that satisfies `AppModule`. It registers response schemas, locale loaders, a terms-page slot item and dev-only doc blocks. It has no routes and no navigation: delivery is components and a store, and other modules mount them.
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
