---
source: src/modules/payments/module.ts
source_sha256: 1f570238db7363caf42b79db4522dc09c71b30e16bbd3974363ff6c12477ed95
context_sha256: 298c25e3dec5d680de959347a77337964061de81c980daf7e31dd1b7c257785e
generated_at: 2026-12-14T12:11:41.063831+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/module.ts

## Purpose
Declares the `payments` module manifest (an `AppModule`) for the app registry. It contributes the staff payments page, the response schemas, the locale loaders and a terms-page section. The payment panel shown on an order is contributed through the module's barrel, and the orders module mounts it. Removing the module removes the panel, the pay flow and the page, plus one registry line.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest. Its fields are:
  - `name: 'payments'` and `loadingKeys: ['payments']`.
  - `routes`: imported from `./routes`.
  - `navigation`: one entry, `PaymentsList`. It uses the label `navigation.label-payments`, `plural: 1`, `order: 56`, the `admin` section, the group `navigation.group-sales` and the `Landmark` icon. Its `badge` calls `useWorkCount('salesPayments')`, the shop-tasks summary from `@/kernel/work-counts`.
  - `responseSchemas`: lazy import of `paymentsResponseSchemas` from `./response-schemas`.
  - `locales`: lazy `en` and `it` JSON dictionaries, wrapped with `dictionary` from the registry.
  - `slots['terms-sections']`: an async component, `src/modules/payments/components/PaymentsTermsItem.vue`.
  - `devBlocks`: development-only docs and navigation hints. They are `undefined` outside `import.meta.env.DEV`. They point to `PaymentsList`, `OrdersList` (orders module) and `Cart` (cart module).
- **`declare global` `ImportMetaEnv.VITE_TEST_CARDS`**: an optional build-time flag. It shows the test-card picker outside dev, in `PaymentPanel.vue`. `build:e2e` sets it.

## Relationships
- `src/modules/payments/routes.ts`: supplies the module's route definitions. The nav entry `PaymentsList` and the dev block's `route: 'PaymentsList'` refer to a route by that name.
- `src/modules/orders/module.ts`: orders mounts `PaymentPanel`, so the dependency is orders → payments. Payments imports nothing from `orders`. The dev block links to `OrdersList` through `routeOf: 'orders'`.
- `src/modules/cart/module.ts`: the dev block links to the `Cart` route (`routeOf: 'cart'`) to say that checkout offers the payment methods.
- `src/modules/returns/module.ts`: the file content shows no direct interaction.
- `scripts/audit/spec-gaps/SKILL.md`: the file content shows no direct interaction.

## Notes
- The doc comment says the payment provider is the API's business. The module keeps only the panel that belongs to an order.
- Its context map is in `docs/modules/payments.md` under "Its neighbourhood". The module's subdomain is `supporting`.
