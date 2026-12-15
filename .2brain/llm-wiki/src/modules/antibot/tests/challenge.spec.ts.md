---
source: src/modules/antibot/tests/challenge.spec.ts
source_sha256: 858e0416c20e5a30b4af87d6175d73ce6730bf90439662090ec942f272025dd8
context_sha256: 853c9e769233f8065c0591c628b52da798418653e8d8f4ee62c013ceaca8fda0
generated_at: 2026-12-14T10:42:43.902229+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/tests/challenge.spec.ts

## Purpose
Network-edge test for `fetchAntibotChallenge`. Other specs (e.g. `human-check.spec.ts`) mock that function away, so this file is the one place that checks the widget's call actually reaches `GET /antibot/challenge` and returns the parsed response.

## Key elements
- `describe('fetchAntibotChallenge')` contains a single test: "fetches the challenge from GET /antibot/challenge".
- The test builds a fixture challenge: `parameters` (`algorithm: 'PBKDF2/SHA-256'`, `nonce`, `salt`, `cost: 1`, `keyLength: 32`, `keyPrefix`) plus a `signature`.
- It registers a per-test MSW handler for `GET */antibot/challenge` that responds with the fixture as JSON.
- It asserts `fetchAntibotChallenge()` resolves to a value `toEqual` the fixture. The promise is returned, so vitest awaits it.

## Relationships
- **`src/modules/antibot/challenge.ts`**: the module under test. The spec imports `fetchAntibotChallenge` from it.
- **`tests/support/unit/msw-server.ts`**: supplies the shared MSW `server` instance. The test adds a handler to it, and that handler intercepts the request.

## Notes
- The handler pattern `*/antibot/challenge` matches any origin, so the test doesn't depend on a base URL.
- Only the happy path is covered. There are no error, non-200 or malformed-response cases.
- The handler is added as a runtime override on the shared server. Resetting handlers between tests would have to happen in shared setup, not in this file.
