---
source: src/modules/observability/components/AdminOverviewTab.vue
generated_at: 2026-12-14T11:44:05.308532+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/components/AdminOverviewTab.vue

## Purpose
The Overview tab of the admin dashboard. It takes the health and metrics payloads that the parent view has already fetched and turns them into KPI cards, status dots, and definition lists. The tab holds no state of its own. Every colour, glyph, and value mapping is a pure function of its props.

## Key elements
- **Props**: `health?`, `metrics?`, `loading`, `healthError?`, `metricsError?`. The types are `ObservabilityHealth` and `ObservabilityMetricsSummary`, imported from `@types`.
- **Emit**: `refresh`. The Refresh button raises it, and the parent does the fetching.
- **`healthStatus`**: status for the API health card. It returns `loading`, then `error`, then `unknown` (no data), then `ok` or `warn` from `health.status`.
- **`dependencyStatus(state)`**: maps a dependency state to a card status.
  - `ready` and `disabled` map to `ok`.
  - `connecting` maps to `warn`.
  - Anything else maps to `error`.
  - A missing state maps to `unknown`.
- **`DEPENDENCY_KEYS`**: `database`, `cache`, `queue`. It is checked with `satisfies` against `ObservabilityHealth['dependencies']`. Each key also forms the card title key `admin-page.kpi-<key>`.
- **`dependencyCards`**: one `AdminKpiCard` per dependency key.
- **`errorRateStatus`**: `error` above a 10% error rate, `warn` above 2%, otherwise `ok`. It returns `unknown` when there are no metrics.
- **`kpiCards`**: the KPI row.
  - API status.
  - The dependency cards.
  - Uptime. It prefers `health.uptimeSeconds` and falls back to `metrics.process.uptimeSeconds`.
  - Requests.
  - Errors.
  - Error rate.
  - p50 latency.
  - p95 latency.
  - Missing values show `EMPTY_VALUE`.
- **`KPI_DOT_CLASSES`, `kpiDotClass`**: map status to a Tailwind background class (`bg-success`, `bg-warning`, `bg-error`, `bg-info`, `bg-secondary`).
- **`kpiStatusText`**: a localised status word, rendered `sr-only` beside the colour-only dot.
- **`flag` / `flagText`**: a `✓`/`✗` glyph for boolean integration rows, and the localised Enabled/Disabled text that goes with it.
- **`figureLabel(key)`**: returns `figure.<key>` when `i18n.te` finds that translation. Otherwise it returns the raw key.
- **Template**:
  - A refresh button (`data-test="admin-overview-refresh"`) and a "last updated" time.
  - The KPI card grid.
  - An auth card (login success/failure, signup success), shown when `metrics.auth` exists.
  - A figures card (`data-test="figure-row"` rows), shown when `metrics.figures` is non-empty. A figure with an undefined value shows an "unavailable" label.
  - A system card, shown when `health` exists. It lists environment, service, runtime version, and memory rows, and probably more beyond what is visible here.

## Relationships
- **`src/modules/observability/types.ts`**: supplies the `AdminKpiCard` type, which the card builders and status helpers use.
- **`src/modules/observability/views/Admin.vue`**: the parent. It fetches the data, passes the props, and handles `refresh`.
- **`src/modules/observability/tests/admin-overview-tab.spec.ts`**: the spec for this component.

## Notes
- **Dependency status**: `disabled` counts as `ok`, not a warning. Running without Redis or RabbitMQ is a supported configuration, and amber would leave the card permanently yellow there.
- **Tailwind**: dot classes are written out as full literals in a top-level `*_CLASSES` const. Tailwind's scanner and the Tailwind lint can't see interpolated names like `bg-${color}`.
- **Accessibility**: the status dot, and likely the flag glyphs too, don't rely on colour or shape alone. Each has a screen-reader or visible text equivalent.
- **Figures card**: the page names no module. Other modules contribute totals through `metrics.figures`, and unlabelled keys show as they are.
- **Formatting and layout helpers**: values are formatted with helpers from `@/infrastructure/utils/formatters.ts`, and label/value rows use the `DefinitionRow` molecule from `@/ui/molecules/DefinitionRow.vue`. Neither is a direct graph neighbor of this file.
