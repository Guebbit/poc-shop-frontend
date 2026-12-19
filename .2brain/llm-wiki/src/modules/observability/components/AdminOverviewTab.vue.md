---
source: src/modules/observability/components/AdminOverviewTab.vue
source_sha256: d52410bb58ada6ac62efe87184618e52432454197849a2657396fdf936c7af3e
context_sha256: cd5bd76ed3a1ca58f0a222c050f216a346e835a2c895be8cfe74543c1ac792c4
generated_at: 2026-12-19T11:31:14.920272+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/components/AdminOverviewTab.vue

## Purpose
The Overview tab of the admin dashboard. It turns the health and metrics payloads that the parent view fetched into a row of KPI cards, plus detail sections for auth counters, module-contributed figures and system info. It holds no state of its own. Every colour and glyph mapping is a pure function of its props.

## Key elements
- **Props**: `health`, `metrics`, `loading`, `healthError`, `metricsError`. The parent owns all fetching.
- **Emit `refresh`**: raised by the Refresh button. The button is disabled and shows a loading label while `loading` is true.
- **`healthStatus`**: status for the API card. It returns `loading`, then `error`, then `unknown` (no data), then `ok` or `warn` from `health.status`.
- **`dependencyStatus(state)`**: maps a dependency state to a card status.
  - `ready` and `disabled` map to `ok`.
  - `connecting` maps to `warn`.
  - Anything else maps to `error`.
  - A missing state maps to `unknown`.
- **`DEPENDENCY_KEYS` / `dependencyCards`**: one card each for `database`, `cache` and `queue`. The title key is `admin-page.kpi-<key>`.
- **`errorRateStatus`**: `error` above a 10% error rate, `warn` above 2%, otherwise `ok`. It is `unknown` when there are no metrics.
- **`kpiCards`**: the full card list, in this order:
  - API status
  - the three dependency cards
  - uptime
  - requests
  - errors
  - error rate
  - p50 latency
  - p95 latency

  Missing values show `EMPTY_VALUE`. Error hints appear on the API status and requests cards.
- **`KPI_DOT_CLASSES` / `kpiDotClass`**: map a status to a Tailwind background class (`bg-success`, `bg-warning`, `bg-error`, `bg-info`, `bg-secondary`).
- **`kpiStatusText`**: a screen-reader status word, rendered in an `sr-only` span next to the colour-only dot.
- **`flag` / `flagText`**: a ✓/✗ glyph for boolean integration rows and its localised Enabled/Disabled text.
- **`figureLabel(key)`**: uses `figure.<key>` if the i18n instance has it (`te`), otherwise shows the raw key.
- **Template sections**, each shown only when its data exists:
  - auth counters (`login success`, `login failure`, `signup success`)
  - module `figures`
  - a system card (environment, service, runtime version, and memory when present)

  The rest of the template is not covered here.

## Relationships
- `src/modules/observability/views/Admin.vue` is not listed among this file's graph neighbours by path alone. The neighbouring view is `src/modules/observability/views/Admin.vue`, which supplies the props and handles the `refresh` event.
- `src/modules/observability/types.ts` defines the `AdminKpiCard` shape, including its `status` union, which this file uses for every card.
- `src/modules/observability/tests/admin-overview-tab.spec.ts` covers this component. The `data-test` hooks `admin-overview-refresh` and `figure-row` are in the template.
- `src/modules/observability/index.ts` and `src/kernel/registry.ts` are graph neighbours. This file does not reference either directly in the visible code.

## Notes
- `disabled` dependencies are deliberately painted `ok`. Running without Redis or RabbitMQ is a supported setup, so amber would leave those cards permanently yellow.
- Dot classes are full literal strings on purpose. Tailwind's scanner cannot see an interpolated `bg-${color}`, so the dot would get no background. Keep them in a top-level `*_CLASSES` const so the Tailwind lint also reads them.
- The tab names no other module. Figures from other modules are labelled through `figure.<key>` messages if the module ships them. Otherwise the key is shown, so an unknown total still appears.
- A figure with an `undefined` value renders as "unavailable" in warning colour.
