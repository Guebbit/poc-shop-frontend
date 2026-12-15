---
source: src/modules/observability/components/AuditMetadataDetail.vue
source_sha256: 2719662137ed627de9d883de149aaa52d9c3f85a58b10664ca921f43c9f76f47
context_sha256: 2c3134c40f7fb2956130d2ea244b7bf370306fc8e59a6be32955fb257653b24b
generated_at: 2026-12-14T11:44:18.742541+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/components/AuditMetadataDetail.vue

## Purpose
Renders an audit entry's open-ended `metadata` object as a collapsible detail. Every key is shown as a label/value pair, and the `changes` object (field → `{ from, to }`) gets its own small table. It is generic and reads no action name, so a newly audited action shows its extra metadata without any change here. It renders nothing when there is no metadata to show.

## Key elements
- **Prop `metadata?: Record<string, unknown>`**: the entry's `metadata` as the API returns it.
- **`open` / `regionId`**: `open` is a ref that tracks whether the detail is expanded. `regionId` comes from `useId()` and links the toggle button (`aria-controls`) to the region it opens.
- **`size`**: from `useTouchFriendlySize()`. The toggle button is large on touch devices and small with a mouse.
- **`display(value)`**: converts a value to text. `null` or `undefined` becomes `—`, strings pass through unchanged, and anything else becomes compact JSON.
- **`isChange(value)`**: type guard that accepts any non-null, non-array object.
- **`changes` (computed)**: turns `metadata.changes` into `{ field, from, to }` rows in API order. It returns an empty list if `changes` is missing, is not an object, or is an array. Entries that are not objects are dropped.
- **`pairs` (computed)**: label/value pairs for all metadata keys. The `changes` key is skipped when it produced table rows.
- **Template**: the wrapper `div` appears only if there are pairs or changes. It holds a `v-btn` toggle (`data-test="audit-details-toggle"`) and a `v-show` region (`data-test="audit-details"`). The region contains a `<dl>` of pairs and a `<table data-test="audit-changes">` with Field, From and To columns. Text comes from `admin-page.audit-details-*` i18n keys.

## Relationships
- **`src/modules/observability/components/AdminAuditTab.vue`**: a neighbor in the dependency graph. It presumably shows this component for each audit row, but that is not visible in this file.
- **`src/modules/observability/index.ts`**: the module entry point and a graph neighbor. This file doesn't show how it is referenced there.
- **`src/modules/observability/tests/audit-metadata-detail.spec.ts`**: the component's spec.
- **`useTouchFriendlySize`** from `@/ui/composables/`: supplies the button size.
- **`vue-i18n`** supplies `t`, and the template uses Vuetify's `v-btn`.

## Notes
- If `changes` is present but yields no valid rows, for example when it holds only non-object entries, it is shown as an ordinary pair with its JSON value. The table is used only when rows exist.
- The detail is hidden with `v-show`, not `v-if`. The content stays in the DOM when collapsed.
- Values use `translate="no"` and `break-all` so long identifiers and JSON wrap and are not machine-translated.
- Missing or null `from`/`to` values display as `—`.
