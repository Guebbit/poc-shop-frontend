---
source: src/modules/users/tests/schemas.property.spec.ts
source_sha256: a101049b54241ca9f4444f056fc0415b54cb00f19a92c8a221005bd4bfaf3796
context_sha256: 8a2b9feaa12c8249880e53f883f7795d4e0687219c0ff22b6f5c8752b01b479b
generated_at: 2026-12-14T13:08:33.891337+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/schemas.property.spec.ts

## Purpose
Property-style test that checks the user form schema (`usersSchema`) against the API contract's generated `CreateUserBody` Zod schema. `schemas.spec.ts` pins individual boundaries. This file asks the broader question: does the form accept every body the API accepts, and reject every body the API rejects because of a field the form validates? Because payloads are generated from the contract, a contract change flows into this test automatically.

## Key elements
- `VALIDATED_FIELDS`: a `Set` of `'email'` and `'username'`. These are the only fields the form validates itself. Other fields pass through unchecked.
- Test "accepts every body the contract accepts": runs `PROPERTY_RUNS` times. Each run draws `validPayload(CreateUserBody)` and expects `usersSchema.safeParse(body).success` to be `true`.
- Test "refuses each body the contract refuses…": runs up to `min(PROPERTY_RUNS, 25)` rounds. Each round gets `invalidPayloads(CreateUserBody)` and keeps only the cases whose `field` is in `VALIDATED_FIELDS`. It asserts that at least one case remains, then expects each payload to fail `usersSchema.safeParse`. The failure message is `` `${field}: ${violation}` ``.

## Relationships
- `src/modules/users/schemas.ts`: provides `usersSchema`, the schema under test.
- `tests/support/unit/contract-data.ts`: provides `validPayload` and `invalidPayloads`, which generate payloads from the contract's `CreateUserBody` (imported from `@api/schemas`).
- `tests/support/unit/knobs.ts`: provides `PROPERTY_RUNS`, the iteration count.
- The seed comes from `RANDOM_DATA_SEED`, or a fresh value that is printed on first use. The run count comes from `TEST_PROPERTY_RUNS`.

## Notes
- The refusal test caps rounds at 25 even if `PROPERTY_RUNS` is higher.
- Each round draws a fresh valid base payload, so the broken field is the only difference from a valid body.
- Invalid cases for fields outside `VALIDATED_FIELDS` are filtered out. The form is not expected to reject them.
