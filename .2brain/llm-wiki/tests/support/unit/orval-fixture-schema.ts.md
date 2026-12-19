---
source: tests/support/unit/orval-fixture-schema.ts
generated_at: 2026-12-19T12:12:53.893089+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/orval-fixture-schema.ts

## Purpose
Test helpers that run hand-typed mock data through the Zod schemas generated from the API contract. A spec that mocks `orvalMutator` (or a generated `@api` function) skips the app's own response validation. Without these helpers, a fixture can drift from the real contract and keep passing. Each helper parses the data through the right schema and returns the original, unchanged data.

## Key elements
- **`parseOrvalFixture(method, url, data)`**: for specs that mock `orvalMutator`.
  - It finds the route in the generated `ROUTES` table. It matches the upper-cased method (default `GET`) and the `pattern` against `toPathname(url)`.
  - It looks up `route.schemaName` in `@api/schemas` and runs `safeParse`.
  - A mismatch is recorded with `expect.soft`, so the test fails even if the code under test swallows the error. It then throws the `ZodError`.
  - It throws a plain `Error` if no route matches.
- **`contractResponse(schema, data?)`**: the same check for specs that mock a generated `@api` function. There is no URL to look up, so the caller passes the `<Operation>Response` schema. It throws the `ZodError` on mismatch.
- **`contractBody<TBody>(schema, data?)`**: calls `contractResponse` and casts the result to `TBody`, so it can be handed straight to a mocked client function.
- **`contractRequest(schema, data)`**: checks a request body against the operation's `<Operation>Body` schema. It is for specs that assert on what `orvalMutator` was called with, such as `config.data`. It throws the `ZodError` on mismatch.

## Relationships
- Imports `ROUTES` from `@api/routes` and the schema namespace from `@api/schemas`. Both are generated from the contract.
- The listed spec files under `src/modules/account/tests/` (auth login MFA and restore, auth session, signup, credential, email verification, idle clock, locale preference, OAuth buttons, continue, links store and OAuth, password breach hint, profile account consent, and profile avatar) are the neighbors that use it. Their specs run mocked responses and request bodies through these helpers.

## Notes
- Every helper returns the original `data`, never Zod's parsed output. Parsing would fill in `.default()` fields that a real backend response would not contain.
- It deliberately does not use the app's `resolveResponseSchema`. That table is only filled when the app validates responses, which unit runs leave off, so it would find nothing and pass every fixture.
- `parseOrvalFixture` throws when no route matches. In a test this means a wrong URL.
- Only `parseOrvalFixture` calls `expect.soft`. The `contract*` helpers just throw on mismatch.
- The design mirrors `validateResponseAgainstContract` in `src/infrastructure/http/validate.ts` and the lookups in `response-schema-map.ts`. `toPathname` comes from `@/infrastructure/http/url.ts`. The file is a fork of the paired backend's `tests/support/body-of.ts` and is not kept in sync with it.
