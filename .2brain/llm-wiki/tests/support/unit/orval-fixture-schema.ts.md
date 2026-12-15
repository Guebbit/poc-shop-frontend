---
source: tests/support/unit/orval-fixture-schema.ts
source_sha256: 46160fad5e5faad3af343b853e5e6a185e5c4b1f8c6c2726b80db907064c7122
context_sha256: 7c2ba5d39fe295fe8cfd22e5732b9e42c3320ca3c731bf5330dc7abadbce687d
generated_at: 2026-12-14T14:34:29.548436+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/orval-fixture-schema.ts

## Purpose
Test helpers that prove hand-typed mock responses and request bodies against the schemas in the generated API contract. A spec that mocks `orvalMutator` (or a generated `@api` function) bypasses the app's own validation, so a fixture could drift from the real contract and keep passing. These helpers close that gap without changing the mock's dispatch logic.

## Key elements
- `parseOrvalFixture(method, url, data)`: looks up the route in the generated `ROUTES` table by upper-cased method (default `GET`) and the pathname of `url` (via `toPathname`). It then validates `data` with the schema named by `route.schemaName` in `@api/schemas`.
  - Throws an `Error` if no route matches.
  - Records a mismatch with `expect.soft`, so the test fails even if the code under test swallows the thrown error, then throws the `ZodError`.
  - Returns the original `data`, not Zod's parsed output.
- `contractResponse(schema, data?)`: the same proof for specs that mock a generated `@api` function. There is no URL to look up, so the caller passes the `<Operation>Response` schema. Throws the `ZodError` on mismatch and returns `data` unchanged.
- `contractBody<TBody>(schema, data?)`: wraps `contractResponse` and casts the result to `TBody`, so it can be handed straight to a mocked client function.
- `contractRequest(schema, data)`: the request-side check. It validates what `orvalMutator` was called with (for example `config.data`) against the operation's `<Operation>Body` schema. Throws on mismatch and returns `data` unchanged.

## Relationships
- Imports `ROUTES` from `@api/routes` and `* as schemas` from `@api/schemas`, the generated contract.
- Makes the same two type narrowings as `src/infrastructure/http/response-schema-map.ts` when it reads a schema from the `schemas` namespace. It deliberately does not use the app's `resolveResponseSchema`: that table is filled only when the app validates responses, which unit runs leave off.
- The account module specs under `src/modules/account/tests/` (`auth-login-mfa`, `auth-login-restore`, `auth-session`, `auth-signup`, `credential`, `email-verification`, `idle-clock`, `locale-preference`, `oauth-buttons`, `oauth-continue`, `oauth-links-store`, `oauth`, `password-breach-hint`, `profile-account-consent`) are its neighbors in the dependency graph. They are the consumers that run their mocked fixtures through these helpers.

## Notes
- All helpers return the original `data` on purpose. `schema.parse` would fill in `.default()` fields that the real backend never sent, which would hide the difference between a fixture and a real response. This matches the app's own response check, which validates a real response and discards the parse.
- A missing route in `parseOrvalFixture` throws because in a test it means a wrong URL, not a maintenance gap.
- `contractResponse` and `contractRequest` do not use `expect.soft`. Only `parseOrvalFixture` does.
- The file is a fork of a helper in the paired backend's test support code and is not kept in step with it.
