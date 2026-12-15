---
source: tests/unit/support/orval-fixture-schema.spec.ts
source_sha256: f976b95eae513ae2d10d4636b1cab839dc7dddab9e41a689b90ba260124b2d7b
context_sha256: b5f420f09d02d16a91ef667cd82b2b47107db8ad216d49fb841f0d65908ecf36
generated_at: 2026-12-14T15:07:35.785206+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/support/orval-fixture-schema.spec.ts

## Purpose
Unit tests for `parseOrvalFixture`, the helper that validates every canned `orvalMutator` answer against the contract. The tests are pinned on `GET /` (the health probe returning `{ status: 'ok' }`). No module owns that route, so a failure points at the helper and not at a module.

## Key elements
- **Valid fixture test**: `parseOrvalFixture('get', '/', { status: 'ok' })` returns the very same object (`toBe`, identity). The lowercase `'get'` also shows that the method is accepted case-insensitively.
- **Invalid fixture test**: `{ status: 'down' }` makes the helper throw a `ZodError`. `expect.soft` is spied on, and the test asserts it was called with `false` and a message containing `GET / fixture does not match the contract:`. It also asserts the returned record's `toBe` was called with `true`.
- **Unknown route test**: `GET /no-such-route` throws `parseOrvalFixture: no route in ROUTES for GET /no-such-route`.
- `afterEach` calls `vi.restoreAllMocks()` to undo the `expect.soft` spy.

## Relationships
- Imports `parseOrvalFixture` from `tests/support/unit/orval-fixture-schema.ts`, the only unit under test. The error message refers to a `ROUTES` table, which that module presumably owns.
- Imports `ZodError` from `zod` to assert the thrown error type.

## Notes
- The spy on `expect.soft` is mocked to return `{ toBe: vi.fn() }`. This lets the test check that the helper records a soft failure (`expect.soft(false, msg).toBe(true)`) without failing the test run itself.
- The helper throws the `ZodError` and also records a soft failure, so a bad fixture is reported even if the caller catches the throw.
