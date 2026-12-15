---
source: src/modules/stats/tests/sections.spec.ts
source_sha256: 34c58fc813d2119274c440874fcd491ba4a7aec83009ad6f76d9936024ded9c5
context_sha256: b173ef4120a9928b36b6419eb754d433aabe61a90d692639922eeb9e1ddabb05
generated_at: 2026-12-14T12:54:17.972366+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/sections.spec.ts

## Purpose
Vitest component tests for the three presentational blocks of the stats dashboard: `SalesSection`, `ProductsSection` and `OperationsSection`. Each block is mounted with canned API answers. The tests check formatting and wording only (currency, percentages, labels, links, CSV export, empty states), not how the figures are computed. Mermaid is stubbed, so chart source text can be asserted.

## Key elements
- **`wireModulesIntoCore()`**: called at load time. It comes from `tests/support/unit/wire-modules.ts`.
- **`downloadBlob`**: a hoisted `vi.fn()`. It replaces `downloadBlob` in a partial mock of `@guebbit/js-toolkit`, so CSV exports can be observed.
- **`router`**: a memory-history router. It has a `/:locale` parent route whose children come from `collectModuleRoutes(enabledModules)`, so product links resolve against the real route tree.
- **`MermaidStub`**: replaces `MermaidChart`. It renders `definition` in `<pre data-test="stub-chart">`.
- **`GLOBAL`**: shared mount options. It installs the router, vuetify and i18n plugins, and the MermaidChart stub.
- **`PERIOD`, `LIMITS`, `figures(over)`**: fixtures. `PERIOD` is the Europe/Rome shop zone for 2026-10-01 to 2026-10-02. `figures` builds a full `SalesFigures` with overrides.
- **`beforeEach`**: pushes `/en/sales/stats` and loads the `en` locale.
- **`describe('SalesSection')`**:
  - Headline cards show the change against the previous period (`€150.00`, `+50% vs previous period`).
  - A zero previous figure shows "No earlier figure".
  - Two charts are drawn, a bar for sales and a line for orders, with bucket labels in shop-zone days.
  - The revenue table is exported through `revenue-csv` as `revenue-EUR.csv`, with the same labels as the table.
  - Currencies are kept apart, each with its own cards.
  - The empty state shows when there are no props.
- **`describe('ProductsSection')`**:
  - A product link goes to `/sales/stats/products/p1` and carries the `from` and `interval` query params.
  - Categories are drawn as a pie, with a "counts in both" note.
  - An empty product list shows `products-empty` and no chart.
- **`describe('OperationsSection')`**:
  - Each rate is worded with its counts: cancellation, returns, refund rate, customers, awaiting transfers, paid-not-shipped.
  - Payment-mix pie slices are named "Method · provider".
  - The "deadline" text is omitted when `nearestPayBy` is absent.

## Relationships
- Mounts `SalesSection.vue`, `ProductsSection.vue` and `OperationsSection.vue` from `../components/`. It drives them only through props and `data-test` selectors.
- Uses `wireModulesIntoCore` from `tests/support/unit/wire-modules.ts` for module setup.
- Uses the real `i18n`, `vuetify`, `collectModuleRoutes` and `enabledModules`. Typed fixtures come from `@types`.

## Notes
- Assertions depend on English strings, so the `en` locale is loaded before each test.
- Bucket starts are UTC instants. `2026-09-30T22:00Z` is asserted to appear as "Oct 1", because the shop zone is Europe/Rome.
- Each section takes optional props, and the tests omit some of them (e.g. `categories`, `customers`) to cover partial or empty data.
- The `downloadBlob` mock is never reset in this file. The CSV test reads `mock.calls[0]`.
