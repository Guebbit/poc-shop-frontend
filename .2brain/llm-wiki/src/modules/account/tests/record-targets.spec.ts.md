---
source: src/modules/account/tests/record-targets.spec.ts
source_sha256: d12df3417228799e1f045976dc45ae2724acacfd3c99391784726a55905067fe
context_sha256: 270fa87b0a20afb4e1689824dc3a36082794db543f1c91cc06d3bb43497e0566
generated_at: 2026-12-14T10:30:22.742938+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/record-targets.spec.ts

## Purpose
A Vitest spec that checks the `account` module's declared event targets. Each target maps an event name to the staff page for the record that event was about. The test reads them the way the audit log and notification bell do: through the kernel registry, with only the account module installed.

## Key elements
- `describe('the event targets account declares')`: the single test suite.
- `it.each([['account.deleted', 'UserTarget']])`: a parameterized case of `[eventName, route]`. It currently covers only `account.deleted`, which should resolve to `UserTarget`.
- Test body: calls `registerEventTargets(collectModuleEventTargets([appModule]))`, then asserts `eventTargetRouteOf(eventName)` equals the expected route.

## Relationships
- `src/modules/account/module.ts`: imported as `appModule`, the only module passed to `collectModuleEventTargets`. The event targets that module declares are what the test verifies.

## Notes
- Because only `appModule` is registered, a passing test shows the account module declares its own targets and doesn't rely on other modules.
- To cover more events, add rows to the `it.each` table.
