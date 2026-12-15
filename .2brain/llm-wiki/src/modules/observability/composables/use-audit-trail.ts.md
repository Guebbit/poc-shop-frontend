---
source: src/modules/observability/composables/use-audit-trail.ts
source_sha256: 14943afa01b9335d0a5a5c346cc0e0b5d954ecf1ab74bd72e8b64a04dafdfc53
context_sha256: fd72b78d5074595ebe2a9399c7f704e1979ef3daf14e401b9ff4fe8a707ba9d5
generated_at: 2026-12-14T11:44:50.887798+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/composables/use-audit-trail.ts

## Purpose
A self-contained composable that fetches one page of an audit trail for `AdminAuditTab.vue`. It reads either the platform-wide or the tenant-scoped trail, depending on an `endpoint` argument. The dashboard audit tab, a record's own history and the site-wide audit page can then share one set of pagination and error handling.

## Key elements
- **`AuditEndpoint`** is the type `'platform' | 'tenant'`.
  - `platform` calls `listObservabilityAuditEntries` (`GET /observability/audit`, permission `read:ObservabilitySnapshot`).
  - `tenant` calls `listAuditEntries` (`GET /audit`, permission `read:AuditLog`).
- **`UseAuditTrailReturn`** is the return shape:
  - `entries`, `total` and `pages` are computed refs.
  - `loading` and `error` are refs.
  - `fetchPage` is the loader function.
- **`useAuditTrail(endpoint)`** is the composable. It wraps the API call in `useAsyncAction` from `@guebbit/vue-toolkit`.
  - `entries` is `data.items`, or `[]` before anything has loaded.
  - `total` is `meta.totalItems`, or `0`.
  - `pages` is `meta.totalPages`, or `0`.
  - `fetchPage(filters?)` runs the fetch and resolves to `undefined`.

## Relationships
- **`src/modules/observability/components/AdminAuditTab.vue`** is the consumer the module doc names. It reads `entries`, `total`, `pages`, `loading` and `error`, and calls `fetchPage`.
- **`src/modules/observability/types.ts`** supplies `AdminAuditFilters`, the filter and paging input type.
- **`src/infrastructure/utils/errors.ts`** supplies `getErrorMessage`, passed to `useAsyncAction` as `resolveError`.
- **`src/modules/observability/tests/use-audit-trail.spec.ts`** is the spec for this composable.
- **`src/modules/observability/index.ts`** is listed as a graph neighbor, but the file content does not show how it uses this composable.
- It also depends on `listObservabilityAuditEntries` and `listAuditEntries` from `@api`, `AuditEntryItem` from `@types`, and `translate` from `@/i18n`.

## Notes
- `endpoint` is fixed for the composable's lifetime. To read the other trail, create a second instance.
- `fetchPage` never rejects. `useAsyncAction` turns failures into `error`, so a dead endpoint shows as an error panel instead of blanking the page. The fallback message is `translate('admin-page.error-load-audit')`.
- `since` and `until` are converted with `new Date(...).toISOString()` on both endpoints. `datetime-local` values carry no timezone, and the contract wants an ISO instant. Values that are already ISO pass through unchanged.
- The two branches build their arguments differently:
  - The platform branch passes only `actor`, `action`, `outcome`, `since`, `until`, `page` and `pageSize`.
  - The tenant branch spreads all of `filters` and also passes `target` and `credential`. Empty strings for those two become `undefined`.
  - `target`, `credential` and `flag` exist on the tenant trail only. `flag` rides along through the spread, and its type is `never` on a build whose contract declares no flag.
