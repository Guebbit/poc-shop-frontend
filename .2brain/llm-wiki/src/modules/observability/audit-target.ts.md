---
source: src/modules/observability/audit-target.ts
source_sha256: 239edeebc9cba243181faf072983a14d424750f757d0359d78aec250110bd4b0
context_sha256: ba7ceb70eacd509c3cd9cafd995bf3cdfec3afc21580d5fdbfa32f55fda34e5c
generated_at: 2026-12-14T11:43:24.947971+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/audit-target.ts

## Purpose
Works out where an audit-log row's target should link to. If an enabled module declared a detail page for the target's type (`AppModule.auditTargets`), the row links to that record's page. Otherwise the target is shown as plain text. The file also shortens target ids so they fit in a table cell.

## Key elements
- `shortTargetId(id)` returns a short display form of a target id.
  - A 24-character hex id (a record id) is shown with `shortRef`, meaning its last eight characters, the same `#ref` used elsewhere.
  - Any other id, such as a digest or a language tag, is shown as its first eight characters, which the log lines also start with.
  - The full id is meant to stay in the link's accessible name and in the target filter.
- `auditTargetLocation(router, targetType?, targetId?)` returns a `RouteLocationRaw` for the record's page, or `undefined`. It looks up the route name with `auditTargetRouteOf(targetType)`, then builds the location with `linkIfRouted(router, routeName, { id: targetId })`. It returns `undefined` in three cases:
  - the type has no page;
  - the row has no target;
  - the module that owns the route isn't shipped in this build.

## Relationships
- It imports `shortRef`, `auditTargetRouteOf` and `linkIfRouted` from shared utility and kernel modules outside this file's graph neighbors.
- `src/modules/observability/components/AdminAuditTab.vue` and `src/modules/observability/index.ts` are its neighbors in the graph. The tab is the audit UI that this file's output is meant for. The file itself does not show how either one uses it.
- `src/modules/observability/tests/audit-target.spec.ts` is the spec for this file.

## Notes
- `auditTargetLocation` only needs `router.hasRoute(name)`, so callers can pass a minimal router-like object.
- Types such as an API key, a locale entry, or a session have no page, so they fall through to plain text.
- The 24-hex check is case-insensitive.
