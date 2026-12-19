---
source: src/modules/observability/tests/admin-overview-tab.spec.ts
source_sha256: d215f33b9f3e33d95fcb3bf8cbae67b0cb4290169b7b18caa880d3287d95b0d0
context_sha256: 556c56aa1a9bc3a8c0045a4b50e9ce0cf252d36b2e838c0ccce293d103a60e70
generated_at: 2026-12-19T11:31:52.072773+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/admin-overview-tab.spec.ts

## Purpose
Vitest unit suite for `AdminOverviewTab.vue`. It covers the parts of the tab that are read directly off the health and metrics payloads, not derived from a status. These are the parked-jobs card, the Jobs and Outbox cards, the database and in-flight rows of System, the locale-formatted error-rate KPI, and the Totals card that other modules fill through `figures`. The module doc comment says other KPIs and sections are pure functions of props and are tested elsewhere.

## Key elements
- `aHealth(queues)`: builds a minimal `ObservabilityHealth` fixture with only `queues` varying.
- `healthWith(jobs, outbox?)`: extends `aHealth([])` with jobs and an optional outbox.
- `aMetrics()`: builds an `ObservabilityMetricsSummary` with a 2.5% error rate (5 errors out of 200 requests).
- `withFigures(figures?)`: `aMetrics()` plus a `figures` array.
- `mountTab`, `mountBoth`, `mountMetrics`: mount the component with the Vuetify and i18n plugins. They pass health only, health plus metrics, or metrics only. `mountBoth` is needed because the database and in-flight rows sit in System, which health opens.
- Test groups:
  - **parked jobs**:
    - No `parked-queue-row` elements when `queues` is empty or health is absent.
    - One row per queue, with its name and parked count.
  - **error rate**:
    - `it.each` over `en` (`2.5%`) and `it` (`2,5%`) after `loadLocale`.
  - **totals other modules add**:
    - No rows and no "Totals" heading when `figures` is absent or empty.
    - A zero value renders as `0`.
    - A figure with no value shows "Unavailable" with `.text-warning`.
    - An unlabelled key is shown as the raw key.
  - **scheduled jobs**:
    - The `jobs-empty` message "No scheduled run recorded yet".
    - Each job's name with its formatted last success, or "Never succeeded".
    - `lastError` is shown in `.text-warning`.
  - **outbox**:
    - Pending and dead counts.
    - Only the dead count gets the warning class, and only when it is non-zero.
    - No card when `outbox` is missing (an older server).
  - **database and requests in flight**:
    - Query, error and in-flight counters.
    - Database errors are warned about when above zero.
    - A zero renders as `0`.
    - A counter the server did not send is left out.

## Relationships
- Mounts `src/modules/observability/components/AdminOverviewTab.vue`, the component under test, and asserts on its `data-test` hooks, text and `.text-warning` class.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at module load, before any test runs.
- Also imports `i18n` and `loadLocale` from `@/i18n`, `vuetify` from `@/ui/vuetify`, `formatDateTime` (used to compute the expected last-success text), and the `ObservabilityHealth` and `ObservabilityMetricsSummary` types from `@types`.

## Notes
- A top-level `beforeEach` resets the locale to `en`. The error-rate test switches locale itself.
- The totals tests merge a `figure.sample.read` label into the `en` messages. A module that adds a total ships its label under `figure`, so the spec names no module.
- Several tests assert exact text, such as `'Sample total0'` and `'stranger.count9'`. They depend on the row's label and value being rendered with no separator.
