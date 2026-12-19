---
source: src/modules/returns/module.ts
source_sha256: a2822a25befed6fd9918cdd545eb1a545423a26e68ab348e5d850583e60af388
context_sha256: 73d8dd217faf43be8cac0510424fa365871b30ecb1ba8ffa592282d0426318dd
generated_at: 2026-12-19T11:42:09.564684+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/module.ts

## Purpose
Module manifest for the `returns` feature. It registers the module's routes, navigation entries, response schemas, locale loaders and a terms-page slot with the app's module registry. The module covers a customer's own returns, the staff queue that approves and receives them, and the EU withdrawal button. Its subdomain is `supporting`.

## Key elements
- **Default export** is an object that `satisfies AppModule` (from `@/kernel/registry`). Its fields:
  - `name: 'returns'` and `loadingKeys: ['returns']`.
  - `routes`, imported from `./routes`.
  - `navigation` has two entries, both using the `Undo2` icon:
    - `ReturnsList`: label `navigation.label-returns`, section `account`, order 92.
    - `SalesReturns`: label `navigation.label-sales-returns`, section `admin`, group `navigation.group-sales`, order 59. Its `badge` calls `useWorkCount('returns')`, which supplies the count of returns waiting for a decision.
  - `responseSchemas` lazily imports `returnsResponseSchemas` from `./response-schemas`.
  - `locales` lazily loads `en` and `it` JSON files from `./locales/`, passing each through `dictionary`.
  - `slots['terms-sections']` contributes an async `ReturnsTermsItems.vue` component. It holds what withdrawal and the legal guarantee need written on the terms page.
  - `devBlocks` is set only when `import.meta.env.DEV` is true, otherwise `undefined`. It holds a "Returns" block that links to `docs/modules/returns.md` and has three lines: `ReturnsList`, `SalesReturns`, and `OrdersList` (with `routeOf: 'orders'`).

## Relationships
- **`./routes` (`routes.ts`)**: supplies the route definitions. The navigation entries and dev-block lines refer to its route names (`ReturnsList`, `SalesReturns`).
- **`src/modules/orders/module.ts`**: the doc comment says the order page mounts this module's `WithdrawalPanel`, and a return links back to its order by route name. The dev block's `OrdersList` line points at the orders module through `routeOf: 'orders'`.
- **`@/kernel/work-counts`**: provides `useWorkCount`, used for the staff-queue badge.
- **`@/kernel/registry`**: provides the `AppModule` type and the `dictionary` helper.
- **`src/modules/payments/module.ts`** and **`scripts/audit/spec-gaps/SKILL.md`**: this file's content does not reference either one.

## Notes
- A return is its own object beside the order. The withdrawal button is the create call for a return, not a separate endpoint.
- The dev blocks are development-only. Vite folds `import.meta.env.DEV` to false in a build, so no text from them reaches production.
- The module's context map is in `docs/modules/returns.md`, under the section "Its neighbourhood".
