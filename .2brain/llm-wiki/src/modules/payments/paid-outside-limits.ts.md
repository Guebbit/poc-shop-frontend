---
source: src/modules/payments/paid-outside-limits.ts
source_sha256: 0f9811fa9cf3caa406da40fd628e5bf9a214e7145254cd5f2e5328d5d593f9ed
context_sha256: 89b1ac9bbf4120351750c488ef9441c1528ad9680cea4549e0f656796601513b
generated_at: 2026-12-14T12:11:44.895199+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/paid-outside-limits.ts

## Purpose
Re-exports the contract's maximum length for the "paid outside" reference. It exists because a component does not import `@api/schemas` directly, so this module is the bridge to the API contract's bound.

## Key elements
- `paidOutsideReferenceMax`: an alias for `createRefundBodyPaidOutsideReferenceMax` from `@api/schemas`. It is the longest reference staff may attach to a "paid outside" statement.

## Relationships
- `src/modules/payments/components/PaidOutsideFields.vue` is the related component in the dependency graph. The file's doc comment says components get this limit through the re-export rather than from `@api/schemas`.

## Notes
- The file only re-exports. It defines no value of its own, so the limit comes from the `@api/schemas` contract.
