---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/stats/
files: 37
updated: 2026-12-19T12:40:54.839932+00:00
---

# src/modules/stats/

## Purpose

The `stats` module is a read-only sales reporting area for the people who run the shop. It has two admin pages: a sales dashboard and a per-product sales view. It owns no data and computes no figures. It shows what the stats API returns as charts, tables and CSV downloads. It also holds the client-side rules for choosing a valid period.

## Key parts

- **Module wiring** (`module.ts`, `routes.ts`, `response-schemas.ts`, `index.ts`)
  - `module.ts` is the manifest the kernel registry consumes. It collects the routes, navigation entry, response schemas and locale loaders.
  - `routes.ts` declares the two pages, lazy-loaded so the chart library downloads only when a page opens.
  - `response-schemas.ts` selects the generated operations stamped `stats`, so the HTTP layer can validate responses.
  - `index.ts` is the public barrel that sibling modules import from.
- **State** (`store.ts`): the Pinia store `useStatsStore`. It holds the last answer from each stats endpoint exactly as returned. It does no arithmetic and caches nothing across periods, because the API answers `no-store`.
- **Views** (`views/`)
  - `StatsDashboard.vue` owns the selected period and makes the single `loadDashboard` call. It composes the period form with the sales, products and operations sections and a limits note.
  - `StatsProductSales.vue` plots one product's units ordered and reversed per bucket. It reads the period from the URL query.
- **Section components** (`components/`)
  - `SalesSection`, `ProductsSection` and `OperationsSection` are presentational blocks. They format API figures and do no sums of their own.
  - `StatsPeriodForm.vue` is the period picker. It emits `apply` only for a valid period.
  - `ChartWithTable.vue` renders a chart, an accessible table toggle and a CSV download, all from one `ChartModel`.
  - `MermaidChart.vue` renders Mermaid source as SVG. Mermaid is dynamically imported, runs at `securityLevel: 'strict'`, and the SVG is attached as a parsed DOM node rather than through `innerHTML`.
- **Domain rules** (`domain/`): pure functions with no DOM.
  - `period.ts` and `calendar.ts` handle periods and `YYYY-MM-DD` days. The validation rules mirror the API's. The API's limits arrive as `StatsLimits`.
  - `chart.ts` defines `ChartModel`, the single shape behind every chart, table and CSV.
  - `mermaid.ts` turns a `ChartModel` into Mermaid source and sanitises labels.
  - `csv.ts` builds CSV text and neutralises spreadsheet formula injection.
  - `figures.ts` compares a figure to the previous period and decides when a change displays as "no change".
  - `enums.ts` re-exports generated API enums, because `.vue` files can't import `@api` directly.
  - `index.ts` is the barrel for the domain.
- **Helpers** (`bucket-label.ts`): formats a bucket's start as an axis label in the shop's time zone rather than the browser's.
- **Tests** (`tests/`): Vitest specs sit next to each layer: domain, store, components, views and routes. `tests/e2e/` holds Cypress specs for a11y, failure and empty states, role access and the dashboard against the real backend. They sit in the module so deleting it deletes them.

## How it connects

- **`src/modules/shop/`**: the evidence only says the stats code takes "today" and the time zone from the shop (`shopToday`, the answer's `timeZone`). Check the code for how the dependency is wired.
- **`src/infrastructure/`**: the store calls the generated API through the HTTP layer (`orvalMutator`). The module's response schemas feed that layer's validation. The module manifest is consumed by the kernel registry.
- **`scripts/`, `scripts/audit/`, `docs/`, repository root**: the evidence doesn't describe how these relate to the module. They are probably build, audit, documentation and config tooling that scans or references it. The e2e specs here hold only the route and case lists, and the sweep logic lives in shared helpers.

## Where to start

- `module.ts`: shows the routes, navigation and schemas the module registers.
- `views/StatsDashboard.vue`: shows how the period, the store and the sections fit together.
- `domain/period.ts` and `domain/chart.ts` are worth reading next. They define the period rules and the `ChartModel` shape that everything else builds on.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_stats["src/modules/stats/"]
    m_docs["docs/<br/>25 files"]
    m_scripts["scripts/<br/>79 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_shop["src/modules/shop/<br/>22 files"]
    m_src_modules_stats --- m_docs
    m_src_modules_stats --- m_scripts
    m_src_modules_stats --- m_scripts_audit
    m_src_modules_stats --- m_src_infrastructure
    m_src_modules_stats --- m_src_modules_shop
    style m_src_modules_stats stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs|docs/]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_shop|src/modules/shop/]]

## Files
- `src/modules/stats/bucket-label.ts` — Formats a stats bucket's start instant as a short chart-axis label. It reads the instant in the shop's own IANA time zone rather than the browser's. A bucket starts at the shop's local midnight, stored as a UTC instant, so a viewer in a different zone would otherwise see the previous evening's date.
- `src/modules/stats/components/ChartWithTable.vue` — Renders one chart block for the stats module: a Mermaid picture, a toggle that swaps the picture for an accessible table, and a client-side CSV download. The picture, the table and the CSV are all derived from a single `ChartModel`.
- `src/modules/stats/components/MermaidChart.vue` — A Vue component that renders Mermaid diagram source as an inline SVG for the stats module. Mermaid is loaded with a dynamic `import()` when a chart mounts. It therefore ships in the stats route's chunks and stays out of the entry bundle. The SVG is attached as a parsed DOM node, not through `innerHTML`, and Mermaid runs at `securityLevel: 'strict'`.
- `src/modules/stats/components/OperationsSection.vue` — Renders the "Operations" block of the stats dashboard: cancellation, return and refund rates, customer counts (new vs. returning), awaiting-transfer and paid-not-shipped figures, and payment-mix pie charts. It only words and formats API data; it computes no statistics itself.
- `src/modules/stats/components/ProductsSection.vue` — Section of the stats dashboard showing top products (a table) and sales by category (one pie chart plus table per currency). Each product row links to that product's own sales page, carrying the selected period along. It is presentational: the parent supplies the API answers and the period.
- `src/modules/stats/components/SalesSection.vue` — Renders the sales block of the stats dashboard, with one group per currency. Each group has headline cards that compare against the previous period, two over-time charts (total sales and orders), and a revenue table with CSV export. It is presentational: it formats figures the API already computed and does no sums of its own.
- `src/modules/stats/components/StatsPeriodForm.vue` — The period picker shown at the top of the stats pages. It has two date fields, a bucket-size (interval) select and preset buttons. It edits a local draft and emits `apply` only for a period that passes validation. An impossible range is explained inline instead of being sent to the API and rejected.
- `src/modules/stats/domain/calendar.ts` — Represents calendar days as plain `YYYY-MM-DD` strings. This is the format a date input holds and the stats API's `from`/`to` parameters take. The file provides pure functions to validate, format and do arithmetic on those days. It computes in the browser's local zone, which doesn't change a day's neighbours. It does not decide what "today" is. The caller passes the shop's today (see `shopToday`), and the stats answer reports the zone it used as `timeZone`.
- `src/modules/stats/domain/chart.ts` — Defines the single data shape that every stats chart is drawn from and that every "show as table" view and CSV export is built from. Because the picture, the table and the file all derive from one labelled set of numeric series, they cannot disagree.
- `src/modules/stats/domain/csv.ts` — Builds CSV text client-side from the rows already shown in the stats tables. It neutralises cells that a spreadsheet could interpret as formulas, because product and category titles are shop-owner-typed text that ends up in files opened in Excel (OWASP "CSV Injection").
- `src/modules/stats/domain/enums.ts` — Re-exports runtime enum constants from the generated API (`@api`) so the Stats module's templates can branch on them. A `.vue` file may not import `@api` directly, so this file acts as the intermediary. It currently covers the bucket size that a period form offers.
- `src/modules/stats/domain/figures.ts` — Small, pure rules over the numeric figures returned by the stats API. It holds the logic for comparing a figure to the previous period and for deciding whether a change is small enough to display as "no change".
- `src/modules/stats/domain/index.ts` — Barrel file for the stats domain. It re-exports the domain modules so consumers can import from one path. Its module doc describes the domain as "pure rules over periods, figures, charts and CSV."
- `src/modules/stats/domain/mermaid.ts` — Converts a `ChartModel` into Mermaid diagram source text (`xychart-beta` and `pie`). Because Mermaid parses a mini-language and labels may be shop-owner-typed strings (product or category titles), every label is sanitised before being placed in quotes. Mermaid running at `securityLevel: 'strict'` is the second line of defence.
- `src/modules/stats/domain/period.ts` — Defines the "period" a stats page asks about: a first day, a last day and a bucket size (interval). It also holds the validation rules the API enforces, so the form can reject a bad period before making a request. The API's ceilings are not stored here. They arrive as `StatsLimits` (carried on every period answer, with the store keeping the last). All functions are pure, and "today" is always passed in.
- `src/modules/stats/index.ts` — Public barrel for the Stats module. It lists everything a sibling module may import from Stats, so other modules depend on this entry point and not on Stats internals. Unused exports are allowed on purpose, because a missing export would push the next author to copy the logic.
- `src/modules/stats/module.ts` — Module manifest for the `stats` domain. It collects the module's routes, navigation entry, response schemas and locale loaders into one default export that the kernel registry consumes. The module is a read-only sales reporting area (dashboard and per-product sales page) for the people who run the shop. It owns no data and computes no figures.
- `src/modules/stats/response-schemas.ts` — Declares the response-envelope schema rows for the `stats` backend module. It selects every operation that the generated route table, built from `openapi.yaml`'s `x-module` stamps, attributes to `stats`. This lets the HTTP layer validate stats responses against the contract.
- `src/modules/stats/routes.ts` — Defines the route table for the stats domain: two admin pages, a dashboard and a per-product sales view. Both components are lazy-loaded with dynamic `import()`, so the chart library behind them only downloads when one of the pages is opened.
- `src/modules/stats/store.ts` — Pinia store (`useStatsStore`) for the stats domain. It holds the last answer from each read-only stats endpoint for the sales dashboard and for the per-product sales page. Nothing is cached across periods, because the API answers `no-store` on purpose (these are the shop's takings). The store does no arithmetic or currency conversion. It keeps what the endpoint returned so it can't disagree with the invoices.
- `src/modules/stats/tests/bucket-label.spec.ts` — Vitest spec for `formatBucketStart`, which produces the chart-axis label of a stats bucket. It checks that the label is read in the shop's time zone rather than the browser's, that month buckets omit the day, and that unreadable input falls back to a placeholder.
- `src/modules/stats/tests/calendar.spec.ts` — Vitest unit tests for the calendar-day helpers in `src/modules/stats/domain/calendar.ts`. They pin down how calendar days (date strings in `YYYY-MM-DD` form) are validated, shifted, counted and produced from `Date` objects.
- `src/modules/stats/tests/chart-with-table.spec.ts` — Vitest spec for the `ChartWithTable` component. It checks which source the chart is given, that the table shows the same numbers as the chart, and that the CSV download is built from the same rows. The Mermaid renderer is stubbed because it has its own spec.
- `src/modules/stats/tests/domain.spec.ts` — Vitest unit tests for the stats domain layer: which periods the API will accept, the change figure, CSV escaping, and the Mermaid text generated from chart data. The tests cover pure functions only (no DOM) and pin the rules the module relies on, including defences against CSV formula injection and Mermaid label injection.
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
- `src/modules/stats/tests/views.spec.ts` — Vitest spec for the two stats pages, `StatsDashboard` and `StatsProductSales`, with the stats store stubbed. It checks when each page loads, which period it loads with, how a failed load appears, and where a product page links. The child blocks the pages compose have their own specs.
- `src/modules/stats/views/StatsDashboard.vue` — The sales dashboard page for the stats module. It shows one period form above four data blocks (sales, products, operations, plus a limits note). The page owns the selected period and makes the single `loadDashboard` call. The child sections only render what the store holds.
- `src/modules/stats/views/StatsProductSales.vue` — A page that shows one product's sales over time. For each time bucket it plots units ordered (bars) and units reversed (a line), with a link to the staff orders list filtered to that product and period. The period comes from the URL query, which the dashboard supplies. Otherwise it defaults to the shop's last 30 days.

---
[[target-repo_INDEX|← target-repo index]]
