---
source: src/modules/account/tests/two-factor-enroll-countdown.spec.ts
source_sha256: 83b25aabee43d037f9771be874cd06ee1cbe02bebda2002e0ddb431c757dbf02
context_sha256: b5fd41e332140bd5c3ef467b145e52ba92c351e6a0ee52aceb5e6f05560f2d86
generated_at: 2026-12-14T10:32:22.916099+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/two-factor-enroll-countdown.spec.ts

## Purpose
A Vitest spec that checks an accessibility fix in `TwoFactorEnroll.vue`: for a delivered 2FA method's setup code, the visible ticking countdown text must sit outside any live region, with a separate `role=status` element provided for announcements. It mirrors the same live-region split proven for the login challenge in `two-factor-challenge-view.spec.ts`. The shared announcement logic itself is covered by `use-countdown.spec.ts`.

## Key elements
- `wireModulesIntoCore()` — called at module load to wire modules into core before anything mounts.
- `responses` — a per-test record of canned HTTP responses, keyed by `METHOD /url`.
- `vi.mock('@/infrastructure/http')` — replaces `orvalMutator` with a mock that looks up `responses[key]` and passes it through `parseOrvalFixture(method, url, body)`.
- `mountEnroll()` — sets `responses`, creates a fresh Pinia, and mounts `TwoFactorEnroll` with `method: 'email'`, attached to `document.body`, with the Vuetify and i18n plugins. It canns two responses:
  - `GET /account`, built with `accountView(...)`, for the profile re-read after setup.
  - `POST /account/2fa/methods/email/setup`, returning `delivers: true`, a masked `sentTo`, `resendAfter: 30`, and `expiresAt` 300 seconds from now.
- `beforeEach` / `afterEach` — `beforeEach` clears `document.body` and loads the `en` locale; `afterEach` reloads `en`.
- The single test, "keeps the visible ticking text out of any live region, offering a separate one" — flushes promises, mounts, flushes again, then asserts that:
  - `p.opacity-muted:not([role])` exists and its text contains "expires in".
  - a `[role=status]` element exists.

## Relationships
- `src/modules/account/components/TwoFactorEnroll.vue` — the component under test.
- `tests/support/unit/wire-modules.ts` — supplies `wireModulesIntoCore`.
- `tests/support/unit/account-view.ts` — supplies `accountView`, which builds the canned `GET /account` payload.
- `tests/support/unit/orval-fixture-schema.ts` — supplies `parseOrvalFixture`, which the mocked mutator uses to validate or shape each canned response.
- Also imports `i18n` and `loadLocale` from `@/i18n` and `vuetify` from `@/ui/vuetify`.

## Notes
- `vi.mock` is declared after `wireModulesIntoCore()` in the source, but Vitest hoists it, so the mock applies to the component's imports.
- The test checks only the DOM structure (a non-`role` ticking paragraph plus a `role=status` element). It does not check what the status element announces.
- The test uses promise chains rather than `async`/`await`.
