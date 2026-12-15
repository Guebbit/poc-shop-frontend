---
source: src/modules/observability/tests/audit-metadata-detail.spec.ts
source_sha256: d69e9a451334293b94a7ea545372ef6d0b392670bff250ce90eef32dfcf36fad
context_sha256: 4f1189cb76adf85483063611da067760f2218f9086684ed3a34e216076279e0e
generated_at: 2026-12-14T11:46:56.926969+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/audit-metadata-detail.spec.ts

## Purpose
Vitest unit spec for the `AuditMetadataDetail.vue` component, which renders the generic "what changed" row of an audit entry. It covers how the component handles the shape of the metadata: every key shown as a label and value, and `changes` shown as a before/after table. The component reads no action name, so the spec doesn't test any particular audited action.

## Key elements
- `mountDetail(metadata?)`: helper that mounts `AuditMetadataDetail` with `metadata` as a prop. It attaches to `document.body` and installs the `vuetify` and `i18n` plugins.
- `beforeEach`: empties `document.body` and awaits `loadLocale('en')`.
- Test cases:
  - **Empty input:** `undefined` and `{}` render no `[data-test=audit-details-toggle]`.
  - **Toggle:** the details start closed. Clicking the toggle opens them, and `aria-expanded` changes from `'false'` to `'true'` along with the visibility of `[data-test=audit-details]`.
  - **Key listing:** every key and value is listed. Arrays and objects are printed as compact JSON, e.g. `["url","description"]`.
  - **`changes` table:** a valid `changes` object renders as rows in `[data-test=audit-changes]` with the columns field, before and after. An unset side (`null`) shows as `—`. The raw `changes` pair is not also printed, so no `dl` exists.
  - **Invalid `changes`:** a `changes` value that isn't a change set (e.g. a string) renders as an ordinary key in the `dl`, with no changes table.

## Relationships
- `src/modules/observability/components/AuditMetadataDetail.vue`: the component under test. The spec drives it only through its `metadata` prop and `data-test` selectors.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore()`, which the spec calls once at module load, before any mounting.
- It also uses the app's `@/i18n` (`i18n`, `loadLocale`) and `@/ui/vuetify` plugins to build the mount environment.

## Notes
- Selectors rely on `data-test` attributes: `audit-details-toggle`, `audit-details`, `audit-changes`.
- The expected text is locale-independent: keys, JSON and `—`. The `en` locale is still loaded before each test.
- Each test mounts with `attachTo: document.body`, and `beforeEach` clears the body so mounts don't leak between tests. The visibility assertions depend on this.
