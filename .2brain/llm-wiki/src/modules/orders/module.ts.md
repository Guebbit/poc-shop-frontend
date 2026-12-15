---
source: src/modules/orders/module.ts
source_sha256: bb1bcb0fa7aae837cc90825ff3de252df529edb18596a17af00fdafa9f25cc95
context_sha256: 0001319ac71f970e4b4ee62b87be1390f1c39f57b4fba5bf5db9c6d10c38991c
generated_at: 2026-12-14T11:54:33.579589+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/module.ts

## Purpose
Module manifest for the `orders` module. It registers the module's routes, navigation entries, slot components, audit/event targets, staff tours, response schemas and locale loaders with the app's module registry. The module covers a customer's own order history and the staff/admin screens that view and edit order status. The doc comment says the invariants that decide a status live behind the API, not here.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object. Its fields are:
  - `name: 'orders'` and `loadingKeys: ['orders']`.
  - `routes`: imported from `./routes`.
  - `devBlocks`: a development-only docs block, set only when `import.meta.env.DEV` is true and `undefined` otherwise. It lists dev links to the routes `OrdersList`, `SalesOrders`, `OrderCreate` and `HeldAccounts`.
  - `navigation`: three entries.
    - `OrdersList`: `account` section, order 90.
    - `SalesOrders`: `admin` section, `navigation.group-sales`, order 55. Its badge is `useWorkCount('salesOrders')`.
    - `HeldAccounts`: `admin` section, `navigation.group-sales`, order 56. Its badge is `useHeldAccountsBadge()`.
  - `auditTargets`: `{ order: 'OrderTarget' }`.
  - `auditFlags`: `['ownOrder']`, typed with `satisfies AuditFlag`.
  - `eventTargets`: maps `order`, `payment`, `return`, `shipment`, `fulfillment_order` and `inventory` to `'OrderTarget'`.
  - `slots`: lazy components (via `defineAsyncComponent`) for four slots.
    - `profile-sections` and `cart-notices` both use `PurchaseHoldNotice.vue`.
    - `privacy-sections` uses `OrdersPrivacyItem.vue`.
    - `terms-sections` uses `OrdersTermsItem.vue`.
  - `tourDefinitions` / `tours`: the `order-staff` tour (version 1) with three steps: `payment`, `shipment` and `timeline`. They target `order-payment`, `order-shipment` and `order-timeline` at orders 10, 20 and 30.
  - `responseSchemas`: lazy import of `ordersResponseSchemas` from `./response-schemas`.
  - `locales`: lazy `en` and `it` JSON dictionaries, wrapped with `dictionary`.

## Relationships
- `./routes`: supplies the route table. The nav entries and dev-block lines refer to its route names.
- `./composables/use-held-accounts-badge`: provides the `HeldAccounts` nav badge. `held-accounts-badge.spec.ts` tests it.
- `@/kernel/work-counts` (`useWorkCount`): provides the `SalesOrders` badge.
- `@/kernel/registry`: provides the `dictionary` helper and the `AppModule` type.
- `record-targets.spec.ts`: sits alongside the manifest. Its name suggests it covers the audit and event target mappings, but the file doesn't show this.
- The `eventTargets` keys (payment, return, shipment, fulfillment_order, inventory) match event families owned by sibling modules. Those are `payments`, `returns`, `delivery` and `inventory`. This module routes their events to the staff order page.
- `account`, `cart`, `shop` and `users` appear as graph neighbors. The manifest's `profile-sections` and `cart-notices` slots are filled by the orders module, and the comment says the profile page and the cart "ask each module for their panels". The file has no direct import of those modules.
- `scripts/audit/spec-gaps/SKILL.md`: an audit-tooling neighbor. The file shows no direct interaction.

## Notes
- The `ownOrder` flag uses `satisfies AuditFlag` so no runtime `@api` import is needed. The comment says specs mock `@api`.
- Dev blocks depend on `import.meta.env.DEV`, which Vite folds to false in a production build, so the text isn't shipped.
- The route component `OrderTarget` is named in the manifest comments as the staff page for an order. This module owns that route, so audit and event targets are declared here.
- The doc comment points to `docs/modules/orders.md` § "Its neighbourhood" for the context map. The module's subdomain is `core`.
