---
source: src/modules/observability/types.ts
source_sha256: 5f7310c7a15915b837eab1d9b5a561a5f612d18accf2e862784d01e4c0069a79
context_sha256: 8377281f2699e774c03fdbca0a75605757c1751443112c84858f7f8ae546a2a2
generated_at: 2026-12-14T11:49:16.746007+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/types.ts

## Purpose
View-layer types for the observability domain: shapes the admin dashboard and realtime playground assemble that no single endpoint provides, plus the feed entry and connection lifecycle for the SSE stream. Contract types (e.g. `ObservabilityHealth`, `AuditEntryItem`) come from `@types` (re-exporting the generated `@api` client types) and do not belong here. This file holds only UI/composition-specific types.

## Key elements
- `AuditFlagParameter` — the type of the audit read's `flag` parameter. It resolves to the contract's `AuditFlag` union if `ListAuditEntriesParams` has a `flag` field, and to `never` if it doesn't.
- `AdminTabKey` — `'overview' | 'audit'`, identifying the Admin dashboard tabs.
- `AdminKpiCard` — a KPI card for the overview: `title`, display-ready `value` (string or number), optional `hint`, and optional `status` (`'ok' | 'warn' | 'error' | 'loading' | 'unknown'`). If `status` is omitted, no status badge is shown.
- `AdminAuditFilters` — audit filter form state:
  - `actor`, `action`, `outcome` (`ListAuditEntriesOutcome`), `since`, `until` (ISO timestamps), `page` (1-based) and `pageSize`.
  - Tenant-trail-only fields: `target`, `credential` (API key public name, `sk_` + 8) and `flag`.
- `RealtimeMetricsEntry` — one SSE event as a feed entry: `id` (render key), `kind` (`'snapshot' | 'update' | 'heartbeat'`), receive-time `timestamp`, and an `ObservabilityMetricsPayload` `payload`.
- `RealtimeConnectionStatus` — `'idle' | 'connecting' | 'open' | 'closed' | 'error'`.

## Relationships
- It imports `ListAuditEntriesOutcome`, `ListAuditEntriesParams` and `ObservabilityMetricsPayload` from `@types`. It has no imports from other files in the module.
- The neighbors in this module's `components/`, `composables/` and `views/` directories, `store.ts` and `index.ts` are the likely consumers. The audit-related ones are `AdminAuditTab.vue` and `use-audit-trail.ts`. The overview-related one is `AdminOverviewTab.vue`. The realtime-related one is `RealtimePlayground.vue`. `Admin.vue` fits `AdminTabKey`. This page cannot confirm which neighbor imports which type.

## Notes
- `AdminAuditFilters.target`, `credential` and `flag` apply only to the tenant trail, and `flag` is typed through `AuditFlagParameter`. In a module whose contract has no `flag` parameter, that field resolves to `never`.
- `RealtimeMetricsEntry.kind` mirrors the three named metrics events so the UI can style or label them distinctly.
