---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/stats/
files: 37
updated: 2026-12-14T15:20:06.220793+00:00
---

# src/modules/stats/

## Purpose

The `stats` module is a read-only reporting feature for the shop admin. It provides a sales dashboard and a per-product sales page, with charts, "show as table" views and client-side CSV export. It owns no data and computes no figures. It displays what the stats API returns, and it validates the chosen period in the browser before a request is sent.

## Key parts

- **Module wiring** (`module.ts`, `routes.ts`, `index.ts`, `response-schemas.ts`): `module.ts` is the `AppModule` manifest. It combines the routes, navigation entry, response schemas and locale loaders. `routes.ts` declares two lazy-loaded admin pages, so the chart library downloads only when one is opened. `response-schemas.ts` selects the operations the generated route table attributes to `stats`, so responses can be validated against the contract. `index.ts` is the public barrel for sibling modules.
- **State** (`store.ts`): the Pinia store `useStatsStore` holds the last answer from each stats endpoint exactly as returned. It does no arithmetic and no caching across periods.
- **Views** (`views/StatsDashboard.vue`, `views/StatsProductSales.vue`): the two pages. The dashboard owns the selected period and makes the single `loadDashboard` call. The product page reads its period from the URL query and writes it back on each load.
- **Components** (`components/`):
  - `SalesSection`, `ProductsSection` and `OperationsSection` are presentational dashboard blocks. They format API data and do no sums of their own.
  - `StatsPeriodForm` is the period picker. It emits `apply` only for a valid period.
  - `ChartWithTable` renders a chart, an accessible table toggle and a CSV download, all from one `ChartModel`.
  - `MermaidChart` lazily imports Mermaid and renders it at `securityLevel: 'strict'`, attaching the SVG as a parsed DOM node.
- **Domain rules** (`domain/`): pure functions with no DOM.
  - `period.ts` and `calendar.ts` handle the period, its validation and `YYYY-MM-DD` day arithmetic.
  - `figures.ts` compares a figure to the previous period.
  - `chart.ts` defines the shared chart data shape.
  - `mermaid.ts` turns that shape into Mermaid source and sanitises labels.
  - `csv.ts` builds CSV text and neutralises spreadsheet formulas.
  - `enums.ts` re-exports `@api` enums, because `.vue` files can't import `@api` directly.
  - `index.ts` is the barrel for these files.
- **`bucket-label.ts`**: formats chart-axis labels in the shop's time zone rather than the browser's.
- **Tests** (`tests/`): Vitest specs sit beside the code they cover. Cypress e2e specs in `tests/e2e/` cover the dashboard, accessibility, roles and failure or empty states.

## How it connects

- **`src/infrastructure/`**: the store calls the API through the HTTP layer (`orvalMutator`, which `tests/store.spec.ts` mocks). `module.ts` plugs into the kernel's registry. Its response schemas are validated by the HTTP layer.
- **Repository root**: `response-schemas.ts` depends on the generated route table built from `openapi.yaml`'s `x-module` stamps. `enums.ts` re-exports from the generated `@api` client.
- **`docs/` and `scripts/`**: they appear in the dependency graph, but the files here don't show what the link is, so no relationship is described.

## Where to start

- `module.ts`: shows how the module is assembled, and points to routes, schemas and locales.
- `views/StatsDashboard.vue`: shows how the period, the store and the presentational sections fit together. Read `domain/chart.ts` next to see the shared data shape behind every chart, table and CSV.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_stats["src/modules/stats/"]
    m_docs["docs/<br/>25 files"]
    m_scripts["scripts/<br/>71 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_stats --- m_docs
    m_src_modules_stats --- m_scripts
    m_src_modules_stats --- m_src_infrastructure
    style m_src_modules_stats stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs|docs/]] · [[target-repo_scripts|scripts/]] · [[target-repo_src_infrastructure|src/infrastructure/]]

## Files
- `src/modules/stats/bucket-label.ts` — Formats a stats bucket's start instant as a short chart-axis label. It binds the generic `formatDateTime` helper from `@guebbit/js-toolkit` to the app's current locale and its empty-value glyph. Labels are read in the shop's own time zone, not the browser's. A bucket starts at the shop's local midnight, expressed as a UTC instant. In the browser's zone, a 00:00 Rome bucket would otherwise show as the previous evening for a viewer in London.
- `src/modules/stats/components/ChartWithTable.vue` — Renders one chart block for the stats module: a Mermaid picture, a toggle that swaps the picture for an accessible table, and a client-side CSV download. The picture, the table and the CSV are all derived from a single `ChartModel`.
- `src/modules/stats/components/MermaidChart.vue` — A Vue component that renders Mermaid diagram source as an inline SVG. Mermaid is loaded lazily with a dynamic `import()` when a chart mounts, so it stays out of the entry bundle. Rendering is locked down: the SVG is attached as a parsed DOM node rather than via `innerHTML`, and Mermaid runs at `securityLevel: 'strict'`.
- `src/modules/stats/components/OperationsSection.vue` — Renders the "Operations" block of the stats dashboard: cancellation, return and refund rates, customer counts (new vs. returning), awaiting-transfer and paid-not-shipped figures, and payment-mix pie charts. It only words and formats API data; it computes no statistics itself.
- `src/modules/stats/components/ProductsSection.vue` — Section of the stats dashboard showing top products (a table) and sales by category (one pie chart plus table per currency). Each product row links to that product's own sales page, carrying the selected period along. It is presentational: the parent supplies the API answers and the period.
- `src/modules/stats/components/SalesSection.vue` — Renders the sales block of the stats dashboard, with one group per currency. Each group has headline cards that compare against the previous period, two over-time charts (total sales and orders), and a revenue table with CSV export. It is presentational: it formats figures the API already computed and does no sums of its own.
- `src/modules/stats/components/StatsPeriodForm.vue` — The period picker shown at the top of the stats pages. It has two date fields, a bucket-size (interval) select and a set of preset buttons. It edits a local draft and emits `apply` only for a period that passes `periodProblem`. An impossible range is therefore explained inline instead of being rejected by the API with a 422.
- `src/modules/stats/domain/calendar.ts` — Represents calendar days as plain `YYYY-MM-DD` strings. This is the shape a date input holds and the stats API's `from`/`to` parameters take. The file also provides arithmetic on those days. All functions are pure and work in the browser's own time zone. The shop's zone is left to the server. Where the two differ, the server's reading of a day wins, and the stats answer carries it as `timeZone`.
- `src/modules/stats/domain/chart.ts` — Defines the single data shape that every stats chart is drawn from and that every "show as table" view and CSV export is built from. Because the picture, the table and the file all derive from one labelled set of numeric series, they cannot disagree.
- `src/modules/stats/domain/csv.ts` — Builds CSV text client-side from the rows already shown in the stats tables. It neutralises cells that a spreadsheet could interpret as formulas, because product and category titles are shop-owner-typed text that ends up in files opened in Excel (OWASP "CSV Injection").
- `src/modules/stats/domain/enums.ts` — Re-exports runtime enum constants from the generated API (`@api`) so the Stats module's templates can branch on them. A `.vue` file may not import `@api` directly, so this file acts as the intermediary. It currently covers the bucket size that a period form offers.
- `src/modules/stats/domain/figures.ts` — Small, pure rules over the numeric figures returned by the stats API. It holds the logic for comparing a figure to the previous period and for deciding whether a change is small enough to display as "no change".
- `src/modules/stats/domain/index.ts` — Barrel file for the stats domain. It re-exports the domain modules so consumers can import from one path. Its module doc describes the domain as "pure rules over periods, figures, charts and CSV."
- `src/modules/stats/domain/mermaid.ts` — Converts a `ChartModel` into Mermaid diagram source text (`xychart-beta` and `pie`). Labels can originate from shop-owner-typed product or category titles, so every label is sanitised before it is placed in quotes. This keeps it from closing the quote, opening a directive or injecting markup. Mermaid itself is expected to run at `securityLevel: 'strict'` as a second line of defence.
- `src/modules/stats/domain/period.ts` — Defines the "period" a stats page asks about: a first day, a last day and a bucket interval. It also holds the validation rules the API enforces, so the form can reject a bad period before a request is sent. The API's ceilings (`StatsLimits`) are passed in as arguments and none is stored here. All functions are pure, and "today" is always injected as a `Date`.
- `src/modules/stats/index.ts` — Public barrel for the Stats module. It lists everything a sibling module may import from Stats, so other modules depend on this entry point and not on Stats internals. Unused exports are allowed on purpose, because a missing export would push the next author to copy the logic.
- `src/modules/stats/module.ts` — Module manifest for the `stats` domain. It assembles the module's routes, navigation entry, response schemas and locale loaders into one `AppModule` object, which is the default export and is wired into the kernel's registry. The module is a read-only reporting module: a sales dashboard and per-product sales pages. It owns no data and computes no figures that other modules use.
- `src/modules/stats/response-schemas.ts` — Declares the response-envelope schema rows for the `stats` backend module. It selects every operation that the generated route table, built from `openapi.yaml`'s `x-module` stamps, attributes to `stats`. This lets the HTTP layer validate stats responses against the contract.
- `src/modules/stats/routes.ts` — Defines the route table for the stats domain: two admin pages, a dashboard and a per-product sales view. Both components are lazy-loaded with dynamic `import()`, so the chart library behind them only downloads when one of the pages is opened.
- `src/modules/stats/store.ts` — Pinia store (`useStatsStore`) for the stats domain. It holds the last answer from each read-only stats endpoint for the sales dashboard and for the per-product sales page. Nothing is cached across periods, because the API answers `no-store` on purpose (these are the shop's takings). The store does no arithmetic or currency conversion. It keeps what the endpoint returned so it can't disagree with the invoices.
- `src/modules/stats/tests/bucket-label.spec.ts` — Vitest spec for `formatBucketStart`, which produces the chart-axis label of a stats bucket. It checks that the label is read in the shop's time zone rather than the browser's, that month buckets omit the day, and that unreadable input falls back to a placeholder.
- `src/modules/stats/tests/calendar.spec.ts` — Vitest unit tests for the calendar-day helpers in `src/modules/stats/domain/calendar.ts`. They pin down how calendar days (date strings in `YYYY-MM-DD` form) are validated, shifted, counted and produced from `Date` objects.
- `src/modules/stats/tests/chart-with-table.spec.ts` — Vitest spec for the `ChartWithTable` component. It checks which source the chart is given, that the table shows the same numbers as the chart, and that the CSV download is built from the same rows. The Mermaid renderer is stubbed because it has its own spec.
- `src/modules/stats/tests/domain.spec.ts` — Vitest unit tests for the stats domain rules: which reporting periods the API will accept, how the change figure is computed, CSV cell escaping, and the Mermaid chart text that a label must never be able to break out of. The domain code is pure functions with no DOM, so the tests need no setup.
- `src/modules/stats/tests/e2e/a11y.cy.ts` — Cypress e2e spec that declares which routes of the `stats` module get an accessibility check. It is co-located with the module so that deleting the module also deletes its a11y coverage. It holds only the route list. The sweep logic lives elsewhere.
- `src/modules/stats/tests/e2e/actions.cy.ts` — Cypress e2e spec for the stats pages' failure and empty states. It declares four scenarios as data and passes them to the shared `actionTable` runner. Two scenarios check that an unreadable dashboard or product page shows one alert and recovers on reload. Two check that a period with no data shows its empty copy instead of a blank table.
- `src/modules/stats/tests/e2e/roles.cy.ts` — Cypress e2e spec that checks role-based access to the sales stats pages. Each persona visits the listed pages, and the browser's behavior must match what that persona's own permission rules say. It sits inside the stats module, so deleting the module also deletes its sweep. The file is only the case list. The sweep logic lives in the shared helper.
- `src/modules/stats/tests/e2e/stats.cy.ts` — Cypress end-to-end spec for the sales dashboard (`/en/sales/stats`), run against the real backend. It checks that the page renders its blocks, that charts can be toggled to a table view, that invalid periods are rejected client-side, and that non-admins are redirected. The figures themselves are verified in the backend, not here.
- `src/modules/stats/tests/mermaid-chart-import-fails.spec.ts` — A Vitest unit test covering the failure path of `MermaidChart`. When the Mermaid chunk can't be loaded (offline, stale deploy, or a browser too old for Mermaid 12), the dynamic `import('mermaid')` rejects. The test checks that the component shows a "failed" state instead of leaving a blank box. The table view still holds the numbers.
- `src/modules/stats/tests/mermaid-chart.spec.ts` — Vitest unit spec for the `MermaidChart` component, run with the `mermaid` library mocked. It pins the contract with Mermaid (strict security level, errors thrown instead of drawn), how the returned SVG is placed in the DOM, how stale renders are handled, and how failures are shown.
- `src/modules/stats/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` and `meta.can` values declared by every route in the stats module. A route that silently loses its permission would look the same as a public one. The expected values are therefore written out literally instead of being derived from the routes.
- `src/modules/stats/tests/sections.spec.ts` — Vitest component tests for the three presentational blocks of the stats dashboard: `SalesSection`, `ProductsSection` and `OperationsSection`. Each block is mounted with canned API answers. The tests check formatting and wording only (currency, percentages, labels, links, CSV export, empty states), not how the figures are computed. Mermaid is stubbed, so chart source text can be asserted.
- `src/modules/stats/tests/stats-period-form.spec.ts` — Vitest component spec for `StatsPeriodForm`. It checks that the form emits `apply` only for a period the API will accept, explains why when it won't, and lets the bucket size (`interval`) follow the date range until the visitor picks one.
- `src/modules/stats/tests/store.spec.ts` — Unit tests for the stats Pinia store (`useStatsStore`). The HTTP layer (`orvalMutator`) is mocked as a router keyed on `METHOD /url`, and every canned answer is validated against the API contract's schemas. A fixture that drifts from the spec therefore fails here. The tests pin two things: one dashboard load fires every block with the period's days, and each block's answer is held exactly as the API returned it.
- `src/modules/stats/tests/views.spec.ts` — Vitest spec for the two stats pages, `StatsDashboard` and `StatsProductSales`, with the stats store stubbed and the chart component replaced by a marker. It covers when each page loads, which period it loads with, what a failed load looks like, and where a product page links. The blocks the pages compose are tested in their own specs.
- `src/modules/stats/views/StatsDashboard.vue` — The sales dashboard page for the stats module. It shows one period form above four data blocks. The page owns the selected period and makes the single `loadDashboard` call. The child sections only render what the store holds.
- `src/modules/stats/views/StatsProductSales.vue` — Page showing one product's sales over time: units ordered (bars) and units reversed (line) per time bucket, with a link to the staff orders list filtered to that product and period. The period comes from the URL query (via `periodFromQuery`, defaulting per that helper) and is written back to the URL on each load, so reloads and shared links reproduce the same view.

---
[[target-repo_INDEX|← target-repo index]]
