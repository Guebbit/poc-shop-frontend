---
source: src/modules/returns/module.ts
source_sha256: a2822a25befed6fd9918cdd545eb1a545423a26e68ab348e5d850583e60af388
context_sha256: 6c28419e21f4ae31baa746274ffca24aecbe2ee6f27289245675b1e29baaf0ae
generated_at: 2026-12-14T12:36:11.772283+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/module.ts

## Purpose
Module manifest for the returns feature. It registers the module's routes, navigation entries, response schemas, locale loaders and a terms-page slot with the app's module registry. The module covers a customer's own returns, the staff queue that approves and receives them, and the EU withdrawal button. Its subdomain is `supporting`.

## Key elements
- **Default export** – an object that `satisfies AppModule` (from `@/kernel/registry`). It has these fields:
  - `name: 'returns'` and `loadingKeys: ['returns']`.
  - `routes` – imported from `./routes`.
  - `navigation` – two entries, both using the `Undo2` icon:
    - `ReturnsList`: label `navigation.label-returns`, section `account`, order 92, `plural: 1`.
    - `SalesReturns`: label `navigation.label-sales-returns`, section `admin`, group `navigation.group-sales`, order 59, `plural: 1`. Its `badge` calls `useWorkCount('returns')` from `src/kernel/work-counts.ts`, which shows the returns waiting for a decision.
  - `responseSchemas` – lazily imports `./response-schemas` and returns `returnsResponseSchemas`.
  - `locales` – lazy-loaded `en` and `it` JSON dictionaries from `./locales/`, wrapped with `dictionary` from the registry.
  - `slots['terms-sections']` – an async component, `src/modules/returns/components/ReturnsTermsItems.vue`, for the terms page. It holds the withdrawal and legal-guarantee text.
  - `devBlocks` – a "Returns" block for development only. It links to `docs/modules/returns.md` and has three lines that point to the routes `ReturnsList`, `SalesReturns` and `OrdersList`. The last line uses `routeOf: 'orders'`.

## Relationships
- **`./routes`** (`src/modules/returns/routes.ts`) – supplies the `routes` array. The navigation entries and dev-block lines refer to its routes by name (`ReturnsList`, `SalesReturns`).
- **`src/modules/orders/module.ts`** – the orders module owns the `OrdersList` route. The dev block points to it through `routeOf: 'orders'`. The doc comment says the order page mounts this module's `WithdrawalPanel`, and that a return links back to its order by route name.
- **`src/modules/payments/module.ts`** – this file does not reference payments directly.

## Notes
- `devBlocks` is only set when `import.meta.env.DEV` is true. Vite folds that to false in a build, so the dev text does not reach production.
- The withdrawal button is the create call for a return. It has no separate endpoint, because a return is its own object beside the order.
- The doc comment points to `docs/modules/returns.md`, section "Its neighbourhood", for the context map.
