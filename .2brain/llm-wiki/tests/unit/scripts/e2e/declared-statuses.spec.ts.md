---
source: tests/unit/scripts/e2e/declared-statuses.spec.ts
source_sha256: 25ea0f63a4527dbd9d37ee7cebd72040efb3c4b2e5cc013d9015abb21d420586
context_sha256: ec73ef1b5482bb2a38eb549d9305452c5a94f0de2e82e2fae677df88f2c4edb0
generated_at: 2026-12-14T14:59:15.563654+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/declared-statuses.spec.ts

## Purpose
Vitest unit spec for `declaredStatuses` from `scripts/e2e/declared-statuses.ts`. It verifies that the function returns the HTTP statuses an OpenAPI-style contract declares for a single operation (method plus path).

## Key elements
- `SPEC` — inline YAML fixture with one path, `/orders/{id}/cancel`, whose `post` operation declares responses `"200"`, `"409"`, `"404"` (deliberately out of order) and `default`.
- Test "lists the numeric statuses of the operation, ascending" — expects `declaredStatuses(SPEC, 'POST', '/orders/{id}/cancel')` to equal `[200, 404, 409]`. The result is numeric, sorted ascending, and excludes `default`.
- Test "is empty for an operation or a path the contract does not carry" — expects `[]` for `GET` on the same path (method not declared) and for `POST` on `/nope` (path not declared).

## Relationships
- Imports and exercises `declaredStatuses` from `scripts/e2e/declared-statuses.ts`, which is the only module under test. It is called with `(specText, method, path)`, where the spec is a raw YAML string and the method is uppercase.

## Notes
- The spec passes the contract as a string, not a parsed object.
- The tests use an uppercase method (`'POST'`, `'GET'`). Other casings are not covered.
- A missing operation or path yields an empty array rather than an error.
