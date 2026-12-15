---
source: src/modules/stats/views/StatsDashboard.vue
generated_at: 2026-12-14T12:55:21.534436+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/views/StatsDashboard.vue

## Purpose
The sales dashboard page for the stats module. It shows one period form above four data blocks. The page owns the selected period and makes the single `loadDashboard` call. The child sections only render what the store holds.

## Key elements
- **Named script block**: a plain `<script>` that exports `name: 'StatsDashboardPage'`. This gives the SFC a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`period`**: a `ref<StatsPeriodChoice>` initialised with `periodFromQuery(route.query, new Date())`, so the route query sets the starting period.
- **Store refs**: `sales`, `products`, `categories`, `paymentMix`, `operations`, `customers`, `pipeline` and `loading`, taken from `useStatsStore()` through `storeToRefs`.
- **`useBlockingError()`**: provides `loadError`, `reportLoadError` and `clearLoadError`. A load failure is shown as one inline alert above the blocks instead of a fading toast.
- **`load()`**: clears the previous error, calls `stats.loadDashboard(period.value)`, and reports any rejection through `reportLoadError`.
- **`applyPeriod(next)`**: handles the form's `@apply` event. It sets `period` and calls `load()`.
- **`onMounted`**: calls `load()` for the initial load.
- **Template**: renders, in order:
  - `StatsPeriodForm`
  - `InlineErrorAlert` (`data-test="stats-load-error"`)
  - a time-zone line, shown when `sales` is present (`data-test="stats-time-zone"`)
  - a `v-progress-linear` while `loading`
  - `SalesSection`, `ProductsSection` and `OperationsSection`
  - a limits note (`data-test="stats-limits"`)

## Relationships
- **`src/modules/stats/store.ts`**: `useStatsStore` supplies the block data, `loading`, `limits` and `loadDashboard`.
- **`src/modules/stats/domain/index.ts`** and **`src/modules/stats/domain/period.ts`**: the domain module provides `periodFromQuery` and the `StatsPeriodChoice` type, imported from `../domain`.
- **`src/modules/stats/components/StatsPeriodForm.vue`**: receives `model-value` (the period) and `limits`, and emits `apply`.
- **`src/modules/stats/components/SalesSection.vue`**: receives `sales`.
- **`src/modules/stats/components/ProductsSection.vue`**: receives `products`, `categories` and `period`.
- **`src/modules/stats/components/OperationsSection.vue`**: receives `paymentMix`, `operations`, `customers` and `pipeline`.
- **`src/modules/stats/tests/views.spec.ts`**: the view's test file.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbor, but this file does not import it directly.

## Notes
- The page fetches data once per period change. The sections don't fetch for themselves.
- Both `load()` calls use `void` with an ESLint floating-promise disable, because `load` handles its own failure.
- The error state comes from `useBlockingError` (`@/infrastructure/utils/use-blocking-error.ts`) and is displayed by `InlineErrorAlert` (`@/ui/molecules/InlineErrorAlert.vue`).
- The module comment says Mermaid is imported only on the stats route and only when a chart mounts. This file doesn't import it, so the import is presumably in a child section.
- The time-zone label comes from `sales.period.timeZone`.
