---
source: src/modules/notes/tests/record-targets.spec.ts
source_sha256: 875e746b080b5935015dce2c2488c47049933ea329cce32ce3ae4d0dcdaccbb3
context_sha256: d7bf7b21b757fc7cf336dbe842d05235136e7fd28be28ace15210509363d3b3c
generated_at: 2026-12-14T11:37:21.709619+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/record-targets.spec.ts

## Purpose
A Vitest spec checking that the `note` module declares the staff pages that the audit log and notification bell rely on. It reads those declarations through the kernel registry with only this module installed, the same way the consuming features do.

## Key elements
- **`the audit targets note declares`**: collects the module's audit targets with `collectModuleAuditTargets([appModule])` and registers them with `registerAuditTargets`. It then asserts that `auditTargetRouteOf('note')` returns `'NoteTarget'`.
- **`the event targets note declares`**: collects the module's event targets with `collectModuleEventTargets([appModule])` and registers them with `registerEventTargets`. It then asserts that `eventTargetRouteOf('note.created')` returns `'NoteTarget'`.
- Both suites use `it.each` with a single case each, so more record types or event names can be added as extra rows.

## Relationships
- Imports the default export of `src/modules/notes/module.ts` (`appModule`). That module's audit and event target declarations are the code under test.
- The collector and lookup helpers (`collectModule*Targets`, `register*`, `*RouteOf`) come from kernel files, not from the module. They are the same lookups the audit log and notification bell use.

## Notes
- Only the `note` module is passed to the collectors, so the test shows what this module declares by itself and doesn't depend on other modules.
- Each test registers targets inside the test body. The file does not reset the registry between tests.
