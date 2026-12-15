---
source: src/kernel/audit-flags.ts
source_sha256: 9c6f23b02e3cde463b7827f057041bdca59022762286d87661e21f2a60214692
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:05:19.556813+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/audit-flags.ts

## Purpose
Holds the set of audit flags that the audit log can filter and badge by. The enabled modules' flags are installed once at boot, so the audit log never has to import the modules that raise them. A build without those modules simply has no flag filter, and observability code names no flags.

## Key elements
- `registerAuditFlags(flags)` — installs the enabled modules' flag names, **replacing** any previously registered list (it does not append). The flags are expected to come from `collectModuleAuditFlags`.
- `declaredAuditFlags()` — returns the registered flag names as a readonly array. It is empty if no enabled module raises a flag, or if registration never happened.
- `registeredFlags` (module-private) — the backing list, initially `[]`, in module order.

## Relationships
No graph neighbors; this file has no dependencies and no tracked dependents. Its comments name `collectModuleAuditFlags` as the source of the flag names passed to `registerAuditFlags`.

## Notes
- State is module-level and mutable. Calling `registerAuditFlags` again overwrites the earlier list.
- If `registerAuditFlags` is never called, the audit log offers no flag filter.
