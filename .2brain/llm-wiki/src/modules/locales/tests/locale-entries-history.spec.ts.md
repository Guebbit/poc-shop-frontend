---
source: src/modules/locales/tests/locale-entries-history.spec.ts
source_sha256: db613487edc2793e69e348665e77cb054a2cf18e127273f617f9e7b6140a16b0
context_sha256: eb0492291e3fc8b44081e8c400181809cddefae55d32fb7b7156f780e24f2d13
generated_at: 2026-12-14T11:28:12.072103+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/locale-entries-history.spec.ts

## Purpose
Vitest spec for the "History" link on a language's entries page (`LocaleEntries.vue`). The link points to the audit log filtered on the language's tag. It should appear only for a caller who may read the audit log.

## Key elements
- `wireModulesIntoCore()`: called at module load to wire the modules into the core before anything is mounted.
- `vi.mock('@api', ...)`: keeps the real exports and stubs four calls: `listLocaleEntries`, `listAppLocaleEntries`, `listLocales` and `listLocaleApps`. The stubs return empty results, via the local `emptyPage` helper for the two entries reads.
- `router`: a memory-history router. It nests `collectModuleRoutes(enabledModules)` under `/:locale`, so the link resolves against the real audit route.
- `openEntries()`: pushes `/en/locales/it`, waits for the router, mounts `LocaleEntries` with router, vuetify and i18n, then flushes promises.
- `signIn(canReadAuditLog)`: calls `signInForTest()`, sets a viewer (`operator1`, role `admin`), and sets tenant abilities. It grants `['read', 'AuditLog']` only when the flag is true. Platform abilities are empty.
- `beforeEach`: clears mocks, installs a fresh Pinia, and loads the `en` locale.
- Tests:
  - With `read:AuditLog`, `[data-test=locale-history]` has `href` `/en/audit?target=it`.
  - Without it, the element does not exist.

## Relationships
- `src/modules/locales/views/LocaleEntries.vue`: the component under test.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore`.
- `tests/support/unit/fake-session.ts`: supplies `signInForTest`. The spec then sets the viewer and abilities on the session store.

## Notes
- The expected href contains `target=it`, the language tag. The `it` in the route `/en/locales/it` and the `en` URL prefix are separate things.
- Only the tenant ability is varied between tests. The platform abilities stay empty.
