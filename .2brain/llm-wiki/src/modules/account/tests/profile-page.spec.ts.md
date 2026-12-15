---
source: src/modules/account/tests/profile-page.spec.ts
source_sha256: c129074e1a944b132ccecd5ffff2aaa9b71d10487c997fc37c31da0986483130
context_sha256: d3c89884ad2a25b4ea838d7ebb7981d0993490588f4120ccc32e0540eaee1137
generated_at: 2026-12-14T10:28:16.276277+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-page.spec.ts

## Purpose
Vitest spec that mounts the real `Profile.vue` page to test the record-edit form it owns directly: what an ordinary save sends over `PATCH /account`, and what it deliberately omits. Sibling panels (`ProfileAvatar`, `ProfileSessions`, etc.) are stubbed because each fetches its own data and has its own test file.

## Key elements
- `mountProfile(contributions?)`: mounts `Profile` with the app router, Vuetify and i18n. It provides the `profile-sections` slot via `SLOTS_KEY` and stubs the nine sibling panels.
- `responses`: per-test map of `"METHOD /url"` to canned payloads. It is rebuilt in `beforeEach` with defaults for `GET/PATCH /account` and the `/account/email-change` endpoints (POST, DELETE, resend).
- `orvalMutator` mock: returns `parseOrvalFixture(method, url, responses[key])`. Its call log is what the tests assert against.
- `lastAccountPatch()`: returns the most recent `PATCH /account` raw config, as the store built it, before axios serialization.
- `callsTo(method, url)`: returns the mutator calls for one endpoint.
- `calledCancelPendingEmail()`: reports whether `DELETE /account/email-change` was called.
- `guard` / `useLeaveGuard` mock: captures the `isDirty` ref the page passes to the leave guard.
- `router`: memory-history router built from `collectModuleRoutes(enabledModules)` under `/:locale`.
- `USER`: a representative account record.
- Test groups:
  - **GDPR analytics-consent switch**: flipping it sends `analyticsConsent: true`. If never touched, the field is absent from the serialized PATCH body. Flipping it back to the loaded value leaves the submit button disabled.
  - **Email field and pending change**:
    - An ordinary save omits `email`.
    - A change request goes to `POST /account/email-change` (body checked against `schemas.RequestEmailChangeBody`) and makes no PATCH.
    - A 409 `EMAIL_ALREADY_USED` problem is shown in place in `[data-test=pending-email-error]`.
    - The pending-email notice appears only when `pendingEmail` is set.
    - Resend calls only its own endpoint, not cancel or PATCH.
    - A resend-button lockout counts down the server's `resendAfter` (uses fake timers; the visible part of the test is cut off).

## Relationships
- `src/modules/account/views/Profile.vue`: the component under test, mounted for real.
- `src/infrastructure/http/index.ts`: its `orvalMutator` export is replaced with a mock, so no network I/O happens. The spec reads the mock's calls.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to register modules.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` shapes the mocked responses. `contractRequest` validates request bodies against the `@api/schemas` Zod schemas (`UpdateAccountBody`, `RequestEmailChangeBody`).
- `tests/support/unit/fixtures.ts`: `aProblem(status, errors)` builds the rejected error for the 409 case.
- `tests/support/unit/account-view.ts`: `accountView(...)` builds the `GET /account` and email-change response payloads.
- `tests/support/stub.ts`: `asStub` is imported, but its use is not visible in the shown portion.

## Notes
- Absent fields are asserted with `JSON.stringify(patch.data)` rather than `in`. The store always builds the key as `undefined`, and only serialization drops it. That is what implements the "absent means leave alone" PATCH semantics.
- `PATCH /account` echoes `responses`, not the request body, so the form's payload is checked from the mock's call log.
- Tests are written as promise chains (`flushPromises().then(...)`) and return the promise instead of using `async`/`await`.
- `beforeEach` resets Pinia, clears mocks, loads the `en` locale and navigates to `/en/profile` before each test.
- Relative imports of `tests/support/...` use explicit `.ts` extensions.
