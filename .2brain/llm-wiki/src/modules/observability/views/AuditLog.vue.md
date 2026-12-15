---
source: src/modules/observability/views/AuditLog.vue
source_sha256: 6a5deb98c28d24811c2d7d4a4303a7c001c4a58ef03aeb90af8bcf4847831c1f
context_sha256: 142a93187d8f78f3830747253a0cdfa8b1af49a605d615f46c67733176244015
generated_at: 2026-12-14T11:49:53.890877+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/views/AuditLog.vue

## Purpose
Route-level page for the site's own audit trail. It is available to any tenant role that holds `read:AuditLog` (`manager`, `support`, `moderator`, `admin`), unlike `Admin.vue`'s installation-wide tab, which only platform `operator`s can use. It also works as the history view for a single record: `?target=<id>` pre-fills the target filter. `AdminAuditTab` does the fetching and rendering in both cases.

## Key elements
- **`export default { name: 'AuditLogPage' }`**: a separate non-setup `<script>` block. It gives the SFC a stable name for devtools and `<KeepAlive>`, which `<script setup>` can't declare itself.
- **`target`** (computed): the `target` query param when it is a string. It is `undefined` when the param is absent or repeated (a malformed link).
- **`heroTitle`** (computed): `audit-log-page.page-title-target` with the target interpolated when a target is set. Otherwise it is `audit-log-page.page-title`.
- **Template**: a `#audit-log-page` wrapper containing `PageHeader` (given `heroTitle` and a `-mx-4` class) and `<AdminAuditTab endpoint="tenant" :target="target" />`.

## Relationships
- **`src/modules/observability/components/AdminAuditTab.vue`**: the child component that does the work. This page passes it `endpoint="tenant"` and the initial `target`. The filter stays editable inside the tab.
- **`src/modules/observability/tests/audit-log-view.spec.ts`**: the spec for this view.
- Other collaborators: `PageHeader` from `@/ui/molecules`, `vue-router` (`useRoute`) and `vue-i18n` (`useI18n`).

## Notes
- The route query is read reactively through `computed`. The page never writes the URL back when the filter form in `AdminAuditTab` changes.
- The page renders its own `PageHeader` because the title depends on `?target=`, which a static route meta key can't carry. A comment in the template says the route's meta tells the layout not to render its own hero.
- `-mx-4` offsets the layout's gutter, because the header brings its own.
