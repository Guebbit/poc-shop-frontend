---
source: tests/unit/support/contract-data.spec.ts
source_sha256: 8672ff0d95febb74f4128f90863e4ebf4e8ffd75b99d61d8eafccf0a78bd364e
context_sha256: 82f4ea1aa49a27de30b2d81f744d898993acfb347053778506a1dc32ce2f68fc
generated_at: 2026-12-14T15:07:12.935709+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/support/contract-data.spec.ts

## Purpose
Vitest unit tests for the Zod-driven payload generator in `tests/support/unit/contract-data.ts`. The tests run against small schemas defined in this file, so a failure points at the generator itself and not at a real contract change.

## Key elements
- `SAMPLE_COUNT` (200): number of random draws, chosen so a 4-way random pick almost certainly hits every email shape.
- `body`: a `z.strictObject` fixture with a bounded string (`name`, 3–8), a bounded number (`count`, 1–5), an enum (`kind`), a defaulted boolean (`active`) and an optional string (`note`).
- `describe('validPayload')`:
  - Every generated value passes its own schema, checked over 200 runs.
  - Emails rotate through the awkward shapes: a plus-tag, a long TLD (8 or more letters) and a subdomain.
  - A regex pattern with no known-good sample (`/^zz-\d{3}$/`) throws `no sample value for pattern` instead of emitting an illegal value.
- `describe('invalidPayloads')`:
  - Each returned case (`{ field, violation, payload }`) breaks exactly one field, and the schema rejects every payload.
  - The `'missing required field'` violation is reported only for required fields (`count`, `kind`, `name`). Optional and defaulted fields are excluded.
  - For a `z.union`, cases are generated branch by branch, covering fields `a` and `b`.

## Relationships
Imports `validPayload` and `invalidPayloads` from `tests/support/unit/contract-data.ts`, the only module under test. It uses `vitest` and `zod` directly.

## Notes
- The `validPayload` tests are randomized, so the email-shape assertions rely on the 200-sample count to be reliably satisfied.
- `validPayload` has a generic form (`validPayload<{ email: string }>(schema)`) so callers can type the result.
