---
source: src/modules/account/tests/profile-stale-record.spec.ts
source_sha256: d9ac9934911274424456a8086e536b6172d4fe6523bf3df57de5e741ccb7e58c
context_sha256: 660ad83d8176d7e9d843c7a7366df7130d2f1b7a4f887bdf5e612ca69c693756
generated_at: 2026-12-14T10:28:54.829272+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-stale-record.spec.ts

## Purpose
Vitest spec for the `Profile` page's behavior when a save (`PATCH /account`) is rejected with HTTP 412, meaning the record changed on another device or tab since it was loaded. It checks that the form shows an in-place warning, offers a "reload latest" action, and re-reads `GET /account` when that action is used. It is separate from `profile-page.spec.ts` because that file's shared `orvalMutator` mock answers every PATCH with a success.

## Key elements
- `router`: the real app router, built from `collectModuleRoutes(enabledModules)` under `/:locale`, so child panels resolve links.
- `USER`: the record returned by `GET /account`.
- `PRECONDITION_FAILED`: a 412 reject envelope built with `aProblem(412, [...])`, with code `PRECONDITION_FAILED`.
- `profileReads()`: counts `GET /account` calls on the mocked `orvalMutator`.
- `mockRefusedPatch()`: makes `orvalMutator` reject every PATCH with the 412 envelope. Other requests resolve with `parseOrvalFixture(..., accountView(USER, []))`.
- `submitRefused()`: mounts the real `Profile` with the seven sibling panels stubbed (`ProfileAvatar`, `ProfilePasswordChange`, `ProfileTwoFactor`, `ProfileConnectedAccounts`, `ProfileSessions`, `ProfileExportData`, `ProfileDeleteAccount`). It then ticks the analytics-consent checkbox, submits the form, and returns the wrapper once promises flush.
- `beforeEach`: creates a fresh Pinia, resets the `orvalMutator` mock, loads the `en` locale, and navigates to `/en/profile`.
- Tests, in `describe('Profile — a save answered 412')`:
  - The `profile-form-error` alert contains `generic.error-stale-record` and has a `warning` class, and the `profile-reload-latest` control exists.
  - Clicking `profile-reload-latest` adds exactly one more `GET /account` read and removes the reload control.

## Relationships
- `src/infrastructure/http/index.ts`: its module is mocked so that only `orvalMutator` exists, as a mock function. All HTTP behavior in the spec flows through it.
- `src/modules/account/views/Profile.vue`: the component under test, mounted for real.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the router is built.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` builds the mocked response for non-PATCH requests.
- `tests/support/unit/fixtures.ts`: `aProblem` builds the 412 rejection payload.
- `tests/support/unit/account-view.ts`: `accountView(USER, [])` builds the account response body.

## Notes
- The rejection is thrown as the API's error envelope (not an `Error`), which is this client's rejection contract. The `prefer-promise-reject-errors` lint rule is disabled on that line for this reason.
- The test imports the helpers from `tests/support/unit` by relative path with explicit `.ts` extensions.
- The "re-reads past the store cache" test counts `GET /account` calls. It does not inspect cache options.
