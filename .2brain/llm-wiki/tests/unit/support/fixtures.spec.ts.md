---
source: tests/unit/support/fixtures.spec.ts
source_sha256: 0568ee1da80f425a4c2a9667b3e7417c563301d04b60748357d63d9f387b7b2e
context_sha256: 2c8a9914be34db50b0642d6bb910b6308c82fcd67953a0b1dcb55615efd0ba8a
generated_at: 2026-12-14T15:07:26.936146+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/support/fixtures.spec.ts

## Purpose
Unit tests for the fixture factories (`aUser`, `aTask`). They verify that the factories validate what they build against the generated response schema, so a value the contract rejects fails at the factory, and that the factory returns the object the test wrote rather than Zod's parsed output. The file is tagged `// requires-module: tasks, users`.

## Key elements
- **`refuse an override the contract refuses`**: `aUser({ email: 'not-an-email' })` must throw.
- **`refuse a field the contract does not declare`**: `aUser` given an undeclared `shoeSize` field must throw. The override is cast via `asStub<NonNullable<Parameters<typeof aUser>[0]>>` because a typed override can't name that field. This relies on the schemas being strict objects.
- **`hand back what the test wrote, with no schema default filled in`**: builds a local `zod.strictObject` with a `tags` field that has `.default([])`. It then calls `contractBody` with `{ id: 'a' }` and asserts the result's keys do not include `tags`.
- **`build every default fixture without an override`**: `aUser().email` and `aTask().id` are truthy, so the default fixtures satisfy their schemas.

## Relationships
- `tests/support/unit/orval-fixture-schema.ts`: provides `contractBody(schema, value)`, tested directly here for its no-defaults-filled behavior.
- `tests/support/unit/fixtures-users.ts`: provides `aUser`.
- `tests/support/unit/fixtures-tasks.ts`: provides `aTask`.
- `tests/support/stub.ts`: provides `asStub`, used to cast an invalid override past the type checker.

## Notes
- The strict-object schemas are what make unknown fields throw.
- The result is the caller's own object, not Zod's parse of it. This keeps schema defaults from leaking into fixtures.
