---
source: src/modules/account/tests/profile-guest-consent-sync.spec.ts
source_sha256: ce08a2265f3fb9f34321834d81d929564505aec079d2ce023e3c772c34d7941b
context_sha256: 07e4b1d70726685874f840025be0aed89d1abed8ada99321aaaaf32e016ac9b3
generated_at: 2026-12-19T11:14:31.013852+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-guest-consent-sync.spec.ts

## Purpose
Vitest suite for the login-time consent sync. A guest answers the analytics consent banner and then authenticates into an account with no `analyticsConsent` value. That choice should be saved once through `PATCH /account`. Only the HTTP transport is mocked, as in `profile.spec.ts`. The guest choice goes through the real `useAnalyticsConsentStore`.

## Key elements
- **`NEVER_ASKED_USER`**: fixture user (`u1`/`ada`, role `customer`) with no `analyticsConsent` key. This is the only shape that can trigger a sync.
- **`responses`**: a per-test map keyed by `"METHOD /url"` that holds the canned transport responses.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. It looks up `responses[key]` and returns it through `parseOrvalFixture`.
- **`patchBodies()`**: returns the `data` of every `PATCH` call the mocked `orvalMutator` received, in order.
- **`beforeEach`**: sets a fresh Pinia and clears mocks. It deletes the `analyticsConsent` cookie with `deleteCookie` from `@guebbit/js-toolkit`. It also seeds `GET /account` (via `accountView`) and `PATCH /account` responses.
- **Test cases** in `describe('the guest-consent sync')`:
  - No `PATCH` when neither `VITE_UMAMI_WEBSITE_ID` nor `VITE_FARO_URL` is configured, even if the guest granted consent.
  - No `PATCH` when the guest never answered the banner.
  - No `PATCH` when the account already has an `analyticsConsent` value (`false` in the test).
  - A granted choice sends `{ analyticsConsent: true }`.
  - A denied choice sends `{ analyticsConsent: false }`.
  - Two `fetchProfile(true)` calls on the same store produce exactly one `PATCH`.

## Relationships
- `src/modules/account/stores/profile.ts`: the unit under test. Each test calls `useAccountProfileStore().fetchProfile(true)` and checks the `PATCH` calls that result.
- `src/infrastructure/http/index.ts`: `orvalMutator` is mocked here, and its recorded calls are the assertion source.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` runs on mocked responses.
- `tests/support/unit/account-view.ts`: `accountView()` builds the `GET /account` fixture.

## Notes
- jsdom keeps `document.cookie` across tests in the file, so `beforeEach` clears the cookie explicitly.
- Tests configure analytics with `vi.stubEnv`. Nothing in the file restores the stubbed env, so each test sets the values it needs.
- When the guest has not answered, the choice defaults to `'unknown'` and no cookie exists.
- A comment inside the `responses` object literal in `beforeEach` mentions rules fetched by `setViewer`. No such entry follows it, so the comment is stale or orphaned.
