---
source: tests/unit/kernel/history-link.spec.ts
source_sha256: b7054b73992429cf2be88c1515e4aa1238929356b5b46409e87a7058bbff1454
context_sha256: f3aee53747232d7c18eceecf33421717fe382c64e130385a84bab846c6f174f4
generated_at: 2026-12-14T14:53:32.861608+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/history-link.spec.ts

## Purpose
Unit tests for `useHistoryLink` (`src/kernel/history-link.ts`), the composable that produces the audit-log link on a staff record page. The link should exist only when the record is known, the build ships an audit log route, and the caller satisfies that route's access rule (`read:AuditLog`). The file is tagged `// requires-module: observability`.

## Key elements
- `routerWith(withAuditLog)` — builds a memory-history router with a `Home` route and, optionally, an `AuditLog` route at `/audit`. The route carries `meta: { access: 'auth', can: ['read', 'AuditLog'] }`, mirroring what `src/modules/observability/routes.ts` declares.
- `signIn(canReadAuditLog)` — signs in through `signInForTest()`, sets a viewer (`admin` role) on the session store, and sets tenant abilities to either `[['read', 'AuditLog']]` or empty.
- `linkFor(target, router)` — mounts a probe component with `@vue/test-utils`, calls `useHistoryLink(target)` in its `setup()`, and returns the computed link. This mimics how a page uses it.
- `render` — the probe component's trivial render function.
- `beforeEach` — installs a fresh Pinia with `setActivePinia(createPinia())`.

Test cases:
- With the ability, the link resolves to `{ name: 'AuditLog', query: { target: 'p1' } }`.
- The link tracks a reactive record. It is `undefined` while there is no record, then points at the new target after the record is set to `'p2'`.
- The link is `undefined` without `read:AuditLog`.
- The link is `undefined` when the router has no `AuditLog` route, even if the caller holds the ability.

## Relationships
- `tests/support/unit/fake-session.ts` — supplies `signInForTest()`, which `signIn` calls before setting the viewer and abilities on the real session store (`useSessionStore`).

## Notes
- The composable is called inside a mounted component, and the router is installed as a plugin. The tests do not call it outside a component.
- The tests do not import the real observability routes. The `AuditLog` route is re-declared locally, so the test's route `meta` must be kept in sync with `src/modules/observability/routes.ts` by hand.
