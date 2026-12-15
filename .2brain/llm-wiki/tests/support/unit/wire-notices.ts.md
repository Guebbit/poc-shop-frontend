---
source: tests/support/unit/wire-notices.ts
source_sha256: 76b82132465bd05cb642760c40b54ed94a6299858db2474694eae68a38bbf41a
context_sha256: 29edd653c2832b89e2fb4f6d67d8dff660bbc4d226dfb613b965d9dec8a67297
generated_at: 2026-12-14T14:35:12.010018+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/wire-notices.ts

## Purpose
Test helper that fills the notification bell's notice registry the way the app does: by running the `setup` of the modules that own notification codes. Because `wireModulesIntoCore` runs no `setup`, any spec that words or links a notice must call this helper from `beforeAll`.

## Key elements
- `wireNotices(): Promise<void>` – iterates `enabledModules` (from `@/modules`) and calls `setup?.()` on the modules named `notifications` (the core's codes) and `shop-tasks` (the shop's codes, registered via a lazy import). It then returns `import('@/modules/notifications').then(() => undefined)`, so the promise settles once the lazy registration has landed.

## Relationships
- Imports `enabledModules` from `@/modules`.
- Intended for use in `beforeAll` by notification specs. The neighbors `notifications-bell.spec.ts`, `store.spec.ts` and `use-inbox-lifecycle.spec.ts` (all under `src/modules/notifications/tests/`) are in its dependency graph. The file itself doesn't show how each one uses it.

## Notes
- Call it once per spec file. The registry refuses a code registered twice.
- Only the `notifications` and `shop-tasks` modules are set up. Other enabled modules are skipped.
- Awaiting the returned promise matters. The second import of the same module settles after the one `shop-tasks` already started, so awaiting it ensures the lazy registration is done.
