---
source: src/modules/returns/tests/schemas.spec.ts
source_sha256: 7026a323a9153f880f961f1a88b7a21a0b40ee8ad2bdc9242c01894fdb4104ca
context_sha256: e4f333005720dc298afa4872097e463b2d52f35accf2382fcfe5653afebe9095
generated_at: 2026-12-14T12:39:13.309522+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/schemas.spec.ts

## Purpose
Vitest unit tests for the validation schemas in `src/modules/returns/schemas.ts`: the decline reason code, the decline message, and the return note. The length caps are imported from `@api/schemas` instead of being hardcoded, so a change to the API contract moves the tests with it.

## Key elements
- **`declineReasonSchema` tests**: rejects `''` and `'Worn'`. Accepts only the listed codes `return_period_ended`, `not_returnable`, `no_defect_found` and `other`.
- **`declineMessageSchema` tests**: accepts an empty string. Accepts a string of exactly `declineReturnBodyMessageMax` characters. Rejects one character more.
- **`returnNoteSchema` tests**: accepts an empty string. Accepts a string of exactly `createReturnBodyNoteMax` characters. Rejects one character more.

## Relationships
- Imports `declineMessageSchema`, `declineReasonSchema` and `returnNoteSchema` from `../schemas` (`src/modules/returns/schemas.ts`), the module under test. The tests call `safeParse` on each.
- Imports `createReturnBodyNoteMax` and `declineReturnBodyMessageMax` from `@api/schemas`. These are the contract maximums used as the boundary values.

## Notes
- The boundary checks are exact: the cap passes and cap + 1 fails.
- Empty strings are valid for both the message and the note.
