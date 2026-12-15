---
source: src/modules/observability/composables/use-admin-observability.ts
source_sha256: 7ed05b055f21f0525010e25441609cad89be71264c5596664b984d8faf7e88d1
context_sha256: e0ee955cf1160706c937a7fe0c1c44f1a9294fb75794cab585aeea3ee32c5807
generated_at: 2026-12-14T11:44:36.580628+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/composables/use-admin-observability.ts

## Purpose
Composable that wraps the admin dashboard's two read endpoints, health and metrics overview. It keeps their loading, data and error state in one place for the Admin observability overview tab. The audit trail is deliberately not handled here. `AdminAuditTab.vue` fetches it through `useAuditTrail`, so that component can be reused for a record's history and the site-wide audit page.

## Key elements
- `UseAdminObservabilityReturn`: the return type. It holds the `health` and `metrics` payload refs (`undefined` until the first successful call), per-call `loadingHealth`/`loadingMetrics` flags, `errorHealth`/`errorMetrics` message refs, and the fetchers.
- `useAdminObservability()`: the exported composable. It builds two `useAsyncAction` instances:
  - `getObservabilityHealth()` (GET `/observability/health`), with fallback error message `admin-page.error-load-health`.
  - `getObservabilityMetricsOverview()` (GET `/observability/metrics/overview`), with fallback error message `admin-page.error-load-metrics`.
- `fetchHealth` / `fetchMetrics`: run one call each and resolve with `undefined`.
- `fetchAll`: runs both fetches in parallel with `Promise.all`. Its doc comment describes it as meant for the initial dashboard render.

## Relationships
- `src/infrastructure/utils/errors.ts`: supplies `getErrorMessage`, passed to both actions as `resolveError` to turn a failure into the message stored in the error ref.
- `src/modules/observability/views/Admin.vue`: the dashboard view this composable serves. It is the consumer of the state refs and fetchers.
- `src/modules/observability/index.ts`: the module's index file, a graph neighbor of this file.
- `src/modules/observability/tests/use-admin-observability.spec.ts`: the spec for this composable.
- External dependencies: `useAsyncAction` from `@guebbit/vue-toolkit`, the API calls from `@api`, types from `@types`, and `translate` from `@/i18n`.

## Notes
- Failures never reject. Each error lands in that panel's own error ref, so one panel can render while the other has failed.
- The fetchers return `Promise<void>`. Consumers are expected to read the refs instead of the resolved value.
- The fallback messages are produced with `translate(...)` once, when the composable is called, not on each failure.
