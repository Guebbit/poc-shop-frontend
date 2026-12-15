---
source: src/modules/observability/components/AdminAuditTab.vue
source_sha256: 2a2be46743707fd1f97fcae99a35cd00552ac32f945a40d95606331b0ea25f6f
context_sha256: f95304f0464c48df9230781763413e210dc466959dc1bd8b0dd1bcd749f22d8b
generated_at: 2026-12-14T11:43:45.145089+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/components/AdminAuditTab.vue

## Purpose
A self-fetching audit-log tab: a filter form, a data table and a pager over one audit trail. The `endpoint` prop picks which of two contract-backed reads `useAuditTrail` drives. One component therefore serves the platform dashboard's audit tab, a single record's history and the site-wide audit page, without repeating the fetch and pagination wiring.

## Key elements
- **Props**: `endpoint: AuditEndpoint` (which trail to read) and optional `target` (the target filter's starting value, tenant trail only). The visitor can edit or clear `target`, so it is not a fixed scope.
- **`isTenant`**: true when `endpoint === 'tenant'`. It gates the filters and columns the platform trail's contract doesn't declare (`target`, `credential`, `flag`).
- **`useAuditTrail(props.endpoint)`**: supplies `entries`, `total`, `pages`, `loading`, `error` and `fetchPage`.
- **`filters` / `page` / `pageSize`**: the form criteria (`AdminAuditFilters` minus paging) and paging state. `DEFAULT_PAGE_SIZE` is 50, and `pageSizeOptions` is `[20, 50, 100]`, capped by the contract's `maximum: 100`.
- **`useListUrlState`**: mirrors filters, page and page size to the URL under the `audit` prefix, so a filtered trail can be shared as a link. The allowed values for `outcome` and `flag` come from `ListAuditEntriesOutcome` and the declared audit flags.
- **`toKeyName`**: trims input and, if it looks like a whole API key (`sk_` + 8 chars + `_` + secret), cuts it to the 11-character public name. The secret therefore never reaches the URL, history or request logs. It runs on initial state and on every search.
- **`load`, `handleSearch`, `handlePageChange`, `handleReset`**:
  - `load` fetches with the current filters and paging.
  - `handleSearch` resets to page 1, normalizes the credential, syncs the URL and loads.
  - `handlePageChange` sets the page and loads.
  - `handleReset` clears the filters, restores the default page size and searches.
- **`outcomeOptions` / `outcomeChoice`, `flagOptions` / `flagChoice`**: select options with an "all" row whose value is `null`, plus `useAnyFilterChoice` models that map `null` to "no filter".
- **`flagsOf(item)`**: the declared flags whose `metadata.<flag>` is `true` on a row.
- **`tableHeaders`**: localized columns for timestamp, actor, credential (tenant only), role, action, target, outcome, IP, request id and trace id.
- **`targetLink(item)`**: builds a localized router link via `auditTargetLocation` and `routerLinkI18n`. It returns `undefined` when the target has no page, and the target then renders as plain text.
- **`truncateId`**: shortens ids to 8 characters plus `...`, or `EMPTY_VALUE` when absent.
- **Template**: a `v-card` with a search form (text fields for actor and action, a select for outcome, and more) above the table. A top-level `void load()` runs the initial fetch.

## Relationships
- **`src/modules/observability/composables/use-audit-trail.ts`**: provides the data and fetch logic, and the `AuditEndpoint` type.
- **`src/modules/observability/audit-target.ts`**: `auditTargetLocation` and `shortTargetId` resolve and shorten a row's target link.
- **`src/modules/observability/components/AuditMetadataDetail.vue`**: imported to show a row's metadata.
- **`src/modules/observability/enums.ts`** and **`src/modules/observability/types.ts`**: supply `ListAuditEntriesOutcome` and `AdminAuditFilters`.
- **Consumers**: `src/modules/observability/views/Admin.vue` (the dashboard audit tab), `src/modules/observability/views/AuditLog.vue` (the site-wide page) and `src/modules/inventory/views/PreordersBoard.vue` (presumably a record history). The component is exported through `src/modules/observability/index.ts`.
- **Tests**: `src/modules/observability/tests/admin-audit-tab.spec.ts` and `src/modules/observability/tests/audit-log-view.spec.ts`.
- **Other imports**: `declaredAuditFlags()` from the kernel lists the flags the enabled modules raise. The component also uses the shared UI pieces `DataTable`, `ListPagination`, `PageSizeSelect`, `CopyButton` and `ListSearchActions`, and the `useListUrlState` and `useAnyFilterChoice` composables.

## Notes
- `endpoint` is read once, so a tab reads one trail for its whole life. The lint suppressions mark this and the one-time seeding of `filters` from props.
- The page number is deliberately not preserved across filter changes. The trail is append-only and paged from the newest end, so an old page number would point at different rows.
- The "all" option uses `null`, not `undefined`, because Vuetify treats an `undefined` item value as "use the title" and would send the translated label as the filter.
- If a URL carries no `target`, the tenant trail still starts on `props.target`.
