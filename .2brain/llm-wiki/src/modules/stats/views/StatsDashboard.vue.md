---
source: src/modules/stats/views/StatsDashboard.vue
source_sha256: e267f26f06d58a3830b7791c24d167e27a8c5a012e5b59aebfb81288f6ba891b
context_sha256: c6438480925b04af566aebd2afd14b4e94d479ce6368f20bbffac3e06cecadf1
generated_at: 2026-12-19T11:47:28.056461+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/views/StatsDashboard.vue

## Purpose
The sales dashboard page for the stats module. It shows one period form above four data blocks (sales, products, operations, plus a limits note). The page owns the selected period and makes the single `loadDashboard` call. The child sections only render what the store holds.

## Key elements
- **Named script block**: sets the component `name` to `StatsDashboardPage`. `<script setup>` can't declare a name itself.
- **`period`** (`ref<StatsPeriodChoice>`): the period currently shown. It stays unset until the shop has reported which day "today" is.
- **`load(next)`**:
  - sets `period` and clears any previous error;
  - calls `stats.loadDashboard(next)`;
  - routes a failure to `reportLoadError`.
- **`useBlockingError()`**: provides `loadError`, `reportLoadError` and `clearLoadError`. A failed load shows as one inline alert above the blocks, not as a fading toast.
- **`storeToRefs(stats)`**: exposes `sales`, `products`, `categories`, `paymentMix`, `operations`, `customers`, `pipeline` and `loading` as refs.
- **`onMounted`**:
  - awaits `loadShop()`;
  - computes the initial period with `periodFromQuery(route.query, shopToday(new Date(), shopTimeZone.value))`;
  - passes that period to `load`.
- **Template**:
  - an indeterminate progress bar shows while `period` is unset;
  - once `period` is set, it renders:
    - the period form;
    - the error alert;
    - a time-zone line (only when `sales` is present);
    - a progress bar while `loading`;
    - the three sections;
    - a static limits note.
  - `data-test` hooks are `stats-load-error`, `stats-time-zone` and `stats-limits`.

## Relationships
- **`src/modules/stats/store.ts`**: `useStatsStore` supplies the data refs, `limits` and `loadDashboard`.
- **`src/modules/stats/domain/index.ts`** and **`src/modules/stats/domain/period.ts`**: the domain module provides `periodFromQuery` and the `StatsPeriodChoice` type.
- **`src/modules/stats/components/StatsPeriodForm.vue`**: receives `model-value` (the period) and `limits`. Its `apply` event triggers `load`.
- **`src/modules/stats/components/SalesSection.vue`**: receives `sales`.
- **`src/modules/stats/components/ProductsSection.vue`**: receives `products`, `categories` and `period`.
- **`src/modules/stats/components/OperationsSection.vue`**: receives `paymentMix`, `operations`, `customers` and `pipeline`.
- **`src/modules/stats/tests/views.spec.ts`**: the view's spec file.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbor, but this file doesn't use it directly.

## Notes
- The first load waits for `loadShop()`, so the shop's "today" and time zone decide the default period. Nothing but the loading bar renders until then.
- The `void` promise in `onMounted` has a lint suppression. It explains that `loadShop` never rejects and `load` handles its own failures.
- The module comment says Mermaid is imported only on the stats route, and only when a chart mounts. That import isn't in this file.
