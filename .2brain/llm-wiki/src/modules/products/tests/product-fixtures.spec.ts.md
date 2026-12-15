---
source: src/modules/products/tests/product-fixtures.spec.ts
generated_at: 2026-12-14T12:28:05.493250+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-fixtures.spec.ts

## Purpose
A Vitest spec that checks the `aProduct` fixture factory. The header comment states the design intent. The factory proves what it builds against the generated schema, but it returns the object the test wrote, not Zod's parse of it. This spec guards that behavior.

## Key elements
- `describe('aProduct', ...)`: the only test suite in the file.
- Test "hands back what the test wrote, with no schema default filled in": calls `aProduct()` with no arguments and asserts that `Object.keys(...)` does not contain `requiresShipping`. If the factory returned the parsed output, a schema default would add that key.

## Relationships
- Imports `aProduct` from `./product-fixtures.ts` (`src/modules/products/tests/product-fixtures.ts`), the factory under test and this file's graph neighbor. It is the only dependency besides `vitest` (`describe`, `expect`, `it`).

## Notes
- The test assumes `requiresShipping` is a field with a schema default. The spec doesn't show this. Only the assertion and the header comment suggest it.
- The import uses the explicit `.ts` extension.
