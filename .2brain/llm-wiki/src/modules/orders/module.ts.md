---
source: src/modules/orders/module.ts
source_sha256: bb1bcb0fa7aae837cc90825ff3de252df529edb18596a17af00fdafa9f25cc95
context_sha256: 7e410dc3ad0c23d15269f6ebe3059fb70455d58227609ed633ec7d8c38acf5ab
generated_at: 2026-12-19T11:33:18.640534+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/module.ts

## Purpose
Module manifest for the `orders` module. It registers the module's routes, navigation entries, audit/event targets, slot components, staff tours, response schemas and locale loaders with the app's module registry (`AppModule` from `@/kernel/registry`). It declares wiring only. Per the file's doc comment, the invariants that decide an order's status live behind the API.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object.
- **`name` / `loadingKeys`**: `'orders'` for both.
- **`routes`**: imported from `./routes`.
- **`devBlocks`**: a dev-only "Orders" block with links to `OrdersList`, `SalesOrders`, `OrderCreate` and `HeldAccounts`, plus a pointer to `docs/modules/orders.md`. It is `undefined` outside `import.meta.env.DEV`.
- **`auditTargets`**: maps `order` to the `OrderTarget` staff page.
- **`auditFlags`**: `['ownOrder' satisfies AuditFlag]`. This drives the audit log's "own order" filter and badge. `satisfies` ties the name to the `@api` contract without a runtime import.
- **`eventTargets`**: maps `order`, `payment`, `return`, `shipment`, `fulfillment_order` and `inventory` events to `OrderTarget`.
- **`navigation`**:
  - `OrdersList`: account section, order 90.
  - `SalesOrders`: admin section, "sales" group, order 55, badge from `useWorkCount('salesOrders')`.
  - `HeldAccounts`: admin section, "sales" group, order 56, badge from `useHeldAccountsBadge()`.
- **`slots`**: async-loaded components.
  - `PurchaseHoldNotice.vue` fills `profile-sections` and `cart-notices`.
  - `OrdersPrivacyItem.vue` fills `privacy-sections`.
  - `OrdersTermsItem.vue` fills `terms-sections`.
- **`tourDefinitions` / `tours`**: the `order-staff` tour (version 1) with three steps: `payment` (order 10), `shipment` (order 20) and `timeline` (order 30). Targets are `order-payment`, `order-shipment` and `order-timeline`.
- **`responseSchemas`**: lazily imports `ordersResponseSchemas` from `./response-schemas`.
- **`locales`**: lazy `en` and `it` JSON dictionaries.

## Relationships
- **`src/modules/orders/routes.ts`**: supplies the routes. The `OrdersList`, `SalesOrders`, `OrderCreate`, `HeldAccounts` and `OrderTarget` names used here refer to that module's routes.
- **`src/modules/orders/composables/use-held-accounts-badge.ts`**: provides the badge for the `HeldAccounts` nav item. It is covered by `src/modules/orders/tests/held-accounts-badge.spec.ts`.
- **`src/modules/orders/tests/record-targets.spec.ts`**: a sibling spec, presumably covering the audit and event target maps.
- **`@/kernel/work-counts`**: `useWorkCount('salesOrders')` supplies the `SalesOrders` badge. The comment describes it as orders paid but not yet with a carrier.
- **Other modules**: `src/modules/account/module.ts`, `src/modules/cart/module.ts`, `src/modules/delivery/module.ts`, `src/modules/inventory/module.ts`, `src/modules/payments/module.ts`, `src/modules/returns/module.ts`, `src/modules/shop/module.ts` and `src/modules/users/module.ts` are neighbors in the module graph. The `eventTargets` keys (`payment`, `return`, `shipment`, `fulfillment_order`, `inventory`) cover events from the money, returns, shipping and stock families. The `profile-sections` and `cart-notices` slots are consumed by the profile page and the cart, which ask each module for its panels.
- **`scripts/audit/spec-drift/SKILL.md` and `scripts/audit/spec-gaps/SKILL.md`**: audit tooling that is linked to this file in the graph. The file itself doesn't reference them.

## Notes
- The `OrderTarget` route is declared here because this module owns it. Parked events from other families key on the order id and all resolve to it.
- Specs mock `@api`, so `AuditFlag` is imported as a type only and `satisfies` is used to avoid a runtime import.
- The dev-only `devBlocks` text is folded away in production builds.
- The doc comment points to `docs/modules/orders.md` § "Its neighbourhood" for the context map. It names the subdomain as `core`.
