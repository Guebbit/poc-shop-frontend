---
source: src/modules/account/tests/password-breach-hint.spec.ts
source_sha256: f936e0b60108eec6bb3a7ba6d4ba9624fd19f9b11643f0683e51e675a9f24900
context_sha256: 1dee2b07bcba2bfa544426513375ea1c009d41755ed637bb1eeef4e462da7fac
generated_at: 2026-12-14T10:25:14.317083+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/password-breach-hint.spec.ts

## Purpose
Integration-style Vitest spec that mounts the three real forms wired to `usePasswordBreachCheck` (`ProfilePasswordChange`, `PasswordResetConfirm`, `Signup`). It verifies the *wiring* of the breach hint into each form, not the debounce logic itself, which is covered by `use-password-breach-check.spec.ts`. Fake timers are used because the debounce delay is real, and waiting for it would make the suite slow and flaky.

## Key elements
- `DELAY` (500 ms): how far fake timers advance so the debounced check fires.
- `router`: memory-history router with the real module routes (`collectModuleRoutes(enabledModules)`) nested under `/:locale`.
- `responses`: per-test map of `"METHOD url"` to canned response body. It is reset in `beforeEach` to `{ 'POST /account/password/check': { breached: false } }`.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator` with a mock that looks up `responses[key]` and passes it through `parseOrvalFixture`.
- `checkCallCount()`: counts `orvalMutator` calls to `/account/password/check`.
- `mountPasswordChangeForm`, `mountPasswordResetPage`, `mountSignupPage`: mount helpers. The change form needs no router. The signup helper stubs `RouterLink`.
- Test cases:
  - **ProfilePasswordChange**:
    - The warning appears after the debounce settles on a breached password, with exactly one request.
    - A burst of keystrokes collapses into a single request.
    - The submit is never blocked. A strong-but-breached password still shows the warning, and `POST /account/password` is still called with no `password-change-error` shown.
  - **PasswordResetConfirm**: the warning appears for a breached password and clears once a clean one is entered.
  - **Signup**: the warning appears for a breached password.
- All assertions use the `[data-test=password-breach-warning]` selector.

## Relationships
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked, so no real HTTP happens. Tests inspect its calls.
- `ProfilePasswordChange.vue`, `PasswordResetConfirm.vue`, `Signup.vue`: the components under test, mounted with Vuetify and i18n (plus the router for the latter two).
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates and shapes mocked responses per method and URL.
- `tests/support/unit/account-view.ts`: `accountView(...)` builds the `GET /account` fixture.
- `tests/support/unit/config-answer.ts`: `configAnswer()` builds the `GET /config` fixture for Signup.

## Notes
- `beforeEach` uses fake timers, clears mocks, sets a fresh Pinia, calls `resetConfig()`, and loads the `en` locale.
- Time is advanced with `vi.advanceTimersByTimeAsync(DELAY)` followed by `flushPromises`.
- Tests use promise chains, not `async`/`await`.
- The "never blocks submit" test uses `Password1!` so the form's own strength validation (`usersPasswordSchema` length bounds) passes. This isolates the advisory breach check from strength validation.
- The router must be navigated to `/en/password-reset-confirm` or `/en/signup` before mounting those pages.
- `RouterLink` is stubbed in Signup because app-level static-page routes aren't registered in this module-only router.
