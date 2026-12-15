---
source: src/modules/returns/domain/remedy.ts
source_sha256: 1be5866f23b728a84af44b74d6055f18b0faaba19a64348e7262206c0290e7ce
context_sha256: a82f443d5d50ee591b3482baec3eabcb87e16492b2809b905827ec091f90e1b2
generated_at: 2026-12-14T12:35:37.419067+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/domain/remedy.ts

## Purpose
Defines which remedies a faulty or wrong item can be given (per Directive 2019/771 Art. 13) and which returns offer a choice of remedy. It mirrors server rules so forms don't offer options the server will refuse. The server remains the authority.

## Key elements
- `REMEDIES` — the tuple `['repair', 'replace', 'refund']`, typed with `satisfies readonly ReturnRemedy[]` against the `ReturnRemedy` type from `@types`. The order is the order forms list them: repair and replacement first, refund last.
- `hasRemedyChoice(reason: string): boolean` — returns `true` when the reason is `'defective'` or `'wrong_item'`, meaning the buyer chooses the remedy. It accepts a plain string, so it works with a form's value or the contract's union type.

## Relationships
The graph neighbors are `ReturnRequestForm.vue` and `ReturnStaffActions.vue`. They are related to this file through the dependency graph. The file's own comment says it exists for the forms, but its content doesn't show how each component uses it.

## Notes
- The doc comment says the same reasons (defect or wrong item) are the only ones that cannot carry a handling deduction. That rule is not implemented here. This file only gates the remedy choice.
- This is client-side gating only. The server refuses invalid remedies regardless.
