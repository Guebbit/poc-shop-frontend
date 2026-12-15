---
source: tests/unit/scripts/e2e/contract-mismatch.spec.ts
source_sha256: d7e2f56e275a9eb91670165b8b0fb042e1f4028477a5da16c0aa80b54750dab9
context_sha256: 43a5d8cc87040982bc27098c282cbf566ff4aa0b75e541cde1f133d349c50e6f
generated_at: 2026-12-14T14:58:55.956000+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/contract-mismatch.spec.ts

## Purpose
Vitest unit tests for `isContractMismatch`, the predicate behind the Cypress `[contract]` hook. The file documents the risk it guards against: a false positive fails an innocent test, while a false negative lets contract drift through silently.

## Key elements
- `DIAGNOSTIC` — a sample message in the format `validate.ts` logs: `[contract] response for GET /account does not match the OpenAPI schema:\n  - id: Required`.
- `describe('isContractMismatch')` — four cases, each passing an array of `console.error` arguments:
  - A call whose first argument is the contract diagnostic returns `true`.
  - An unrelated message (`TypeError: x is undefined`) returns `false`.
  - A `[contract]` line that does not say it does not match (`no response schema mapped for GET /x — skipping validation`) returns `false`.
  - A first argument that is not a string returns `false`. This covers an `Error` wrapping the diagnostic text and an empty argument list.

## Relationships
- Imports `isContractMismatch` from `scripts/e2e/contract-mismatch.ts`, the only unit under test.

## Notes
- Matching depends on the message text (`[contract]` plus the "does not match" wording) and on the first argument being a string. An `Error` object carrying the same text is deliberately not treated as a mismatch.
- The "skipping validation" case is the guard against false positives from other `[contract]` log lines.
