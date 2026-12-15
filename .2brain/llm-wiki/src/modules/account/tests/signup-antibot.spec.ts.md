---
source: src/modules/account/tests/signup-antibot.spec.ts
source_sha256: d1b7ad7b4d205f600ff2b7488a246e9241e08a560a578da41f68fcacfe8c9d6e
context_sha256: f6d35a827ddcf945e14d30b81159cff69ae3431f95a45386d6555fa22b127f8a
generated_at: 2026-12-14T10:31:21.526349+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/signup-antibot.spec.ts

## Purpose

A Vitest spec that mounts the real `Signup.vue` page and checks that a token emitted as `solved` by a `human-check` slot contribution is sent as the `antibot-challenge-token` header on `POST /account/signup`. The widget is stubbed with a fixed token. The widget's own branching and the store's forwarding of `options` are covered in other specs, so this file tests only the view wiring.

## Key elements

- `SOLVED_TOKEN` / `HumanCheckStub`: a fixed token (`'solved-token-xyz'`) and a stub widget built with `solvedHumanCheck` that emits it as already solved.
- `responses`: a per-test map of canned responses keyed `${METHOD} ${url}`. It is reset in `beforeEach` with `GET /config` (via `configAnswer()`) and `POST /account/signup` (a minimal user object).
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator` with a mock that returns the canned response, validated through `parseOrvalFixture`.
- `vi.mock('vue-router')`: stubs `RouterLink`, `useRoute` and `useRouter`.
- `calls()`: reads the `orvalMutator` mock calls and merges `options.headers` and `config.headers` the same way the real mutator does. This makes headers attached via `options` visible.
- `signupRequest()`: the last recorded call to `/account/signup`, if any.
- `mountSignup(humanChecks)`: mounts `Signup` with the real `i18n` and `vuetify`, and provides the human-check contributions through `provideHumanChecks`. It defaults to `[HumanCheckStub]`.
- `fillAndSubmit(wrapper)`: fills in the email, both password fields (`VALID_PASSWORD`) and the terms checkbox, submits the form, then awaits `flushPromises`.
- Tests:
  - With the stub contributed, the signup request carries `antibot-challenge-token` equal to `SOLVED_TOKEN`.
  - With no human check contributed (`[]`), the signup is still sent but the header is `undefined`.

## Relationships

- `src/modules/account/views/Signup.vue`: the component under test, mounted for real.
- `src/infrastructure/http/index.ts`: `orvalMutator` is mocked, and the mock's calls are inspected to see what went on the wire.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to wire modules into the core.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates the canned responses.
- `tests/support/unit/config-answer.ts`: `configAnswer()` supplies the `GET /config` response.
- `tests/support/unit/human-check-stub.ts`: `solvedHumanCheck` and `provideHumanChecks` build and inject the stub widget.

## Notes

- `calls()` re-implements the real mutator's header merge (`{...options?.headers, ...config.headers}`). Without it, the header the code attaches via `withAntibotToken` through `options` would not show up in the assertions.
- `beforeEach` sets a fresh Pinia, calls `resetConfig()`, clears mocks, and returns `loadLocale('en')`.
- The `POST /account/signup` fixture must be a real object, not the bodyless `undefined` a 204 resolves to, because `SignupResponse` needs one.
