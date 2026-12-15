---
source: src/modules/account/tests/signup-continue.spec.ts
source_sha256: 35ffdb941eabf1b50340b7002c8a2f22d4ee7ba51eb019e2e02783d0e6c535b8
context_sha256: 2751e197b302c2d199edc7f9465a40e7530a0d85ad80e4d8a83ab8c6408f7193
generated_at: 2026-12-14T10:31:37.303991+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/signup-continue.spec.ts

## Purpose
A Vitest spec that mounts the real `Signup` page and checks where a newly created account is sent afterward. It verifies that a single same-origin relative `?continue=` path is followed, that Home is used when no `?continue=` is given, and that off-site or malformed values are never followed. The transport is mocked at `orvalMutator`.

## Key elements
- `currentQuery`: the query object returned by the mocked `useRoute()`. Each case sets it before mounting.
- `pushSpy`: a shared `vi.fn()` that records every `router.push` call. It is returned from every mocked `useRouter()`, like a real router instance.
- `vi.mock('vue-router', ...)`: stubs `RouterLink`, `useRoute` (`fullPath: '/'`, `params: {}`, `query: currentQuery`) and `useRouter` (`push: pushSpy`, `hasRoute: () => true`).
- `responses`: canned replies keyed `${METHOD} ${url}`.
- `vi.mock('@/infrastructure/http', ...)`: replaces `orvalMutator` with a function that looks up `responses` and passes the result through `parseOrvalFixture`.
- `VALID_PASSWORD`: a password that satisfies the shared composition rule.
- `signUp()`: mounts `Signup` with the `vuetify` and `i18n` plugins, fills in the email, both password fields and the terms checkbox (`[data-test=signup-terms-accepted]`), submits the form, and awaits `flushPromises`.
- `beforeEach`: sets up a fresh Pinia, calls `resetConfig()`, clears mocks, and resets `currentQuery` to `{}`. It seeds `responses` with `GET /config` (via `configAnswer()`) and a successful `POST /account/signup`, then awaits `loadLocale('en')`.
- Test cases, all in `describe('Signup — where the new account lands')`:
  - A same-origin `?continue=/en/products/p1` leads to `push('/en/products/p1')`.
  - No `?continue=` leads to exactly one push with a route object whose `name` is `Home`.
  - A protocol-relative URL (`//evil.example`), an absolute URL (`https://evil.example`) and a repeated param (an array) each produce exactly one push to Home.

## Relationships
- `src/modules/account/views/Signup.vue`: the component under test. It is mounted unmocked, and its post-signup navigation is what the assertions check.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the mocks and tests are defined.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates each canned response for its method and URL inside the mocked `orvalMutator`.
- `tests/support/unit/config-answer.ts`: `configAnswer()` supplies the `GET /config` response.

## Notes
- The header says the password field queues a breach check, and that unmounting cancels it, as `signup-antibot.spec.ts` explains. This spec does not unmount the wrapper itself.
- The header says "Sign up" in the app bar carries the same `continue` value that "Log in" does. This spec only exercises the page's handling of `?continue=`, not the app bar.
- Because `pushSpy` is shared and `vi.clearAllMocks()` runs in `beforeEach`, the `toHaveBeenCalledTimes(1)` assertions count only pushes made during that test.
