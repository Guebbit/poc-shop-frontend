---
source: src/modules/products/tests/product-fixtures.spec.ts
source_sha256: ef7b9d2c84b33720eb0641dcae338a01ba0a9a5ea7ab288aface1d08dda34143
context_sha256: 4a52323caa55612f734f062eb03ef40b773b9f43aa7598e242dd07fc18a3cbfd
generated_at: 2026-12-19T11:40:48.041536+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-fixtures.spec.ts

## Purpose
A Vitest spec that checks one behavior of the `aProduct` fixture factory: it returns the object the test wrote, not Zod's parsed version of it. The header comment says the factory validates what it builds against the generated schema but does not hand back the parsed result, so schema defaults are not added.

## Key elements
- `describe('aProduct', ...)`: the only test suite in the file.
- One test, "hands back what the test wrote, with no schema default filled in". It asserts that `Object.keys(aProduct())` does not contain `requiresShipping`.

## Relationships
- Imports `aProduct` from `src/modules/products/tests/product-fixtures.ts`, the fixture factory under test. This is the only dependency besides `vitest`.

## Notes
- The test treats `requiresShipping` as a field that the schema would default if the parse result were returned. This spec doesn't show where that default is defined. The file only shows that the key must be absent from the factory's output.
- If the factory switched to returning the parsed object, this test would fail.
