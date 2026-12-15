---
source: src/modules/account/tests/password-reset-request-view.spec.ts
source_sha256: 89cfb5d7e7f9b509e7db5c68835a7ed506c5d66b916177933034f799f4d8f557
context_sha256: d52ee07853b74038e667f0ecb50693eebb75ddc1a4064785bf713bf296fb65b8
generated_at: 2026-12-14T10:25:55.459394+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/password-reset-request-view.spec.ts

## Purpose
Vitest spec that mounts the real `PasswordResetRequest` ("forgot password") page and checks its behavior: what it refuses before sending, what it sends, and how server refusals are shown. A refusal that names a field appears on that field. Any other refusal blocks the form in place. `requestPasswordReset` is spied at the auth store, so no real API call is made.

## Key elements
- `router`: a memory-history router built from `collectModuleRoutes(enabledModules)` under `/:locale`. The page uses it to link back to login.
- `mountPage()`: spies `useAccountAuthStore().requestPasswordReset` **before** mounting, then mounts the view with the router, Vuetify and i18n plugins. It returns `{ wrapper, request }`.
- `submitEmail(wrapper, email)`: types into the `input` inside `[data-test=password-reset-email]`, submits the form, then flushes promises.
- `emailMessage(wrapper)`: reads the `.v-messages` text under the email field. It is empty when the field is valid.
- `beforeEach`: sets a fresh Pinia, loads the `en` locale, and pushes `/en/password-reset`.
- Test cases:
  - An invalid address is refused, the store is not called, and a field message appears.
  - A valid address calls the store exactly once with `('ada@example.com', undefined)`, and no error banner appears.
  - A 422 problem whose error has `field: 'email'` puts the message on the email field, with no banner.
  - A 500 problem with no field shows `[data-test=password-reset-request-error]`.

## Relationships
- `src/modules/account/views/PasswordResetRequest.vue`: the component under test, mounted for real.
- `src/modules/account/stores/auth.ts`: `useAccountAuthStore().requestPasswordReset` is the spied boundary.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load to wire modules into the core.
- `tests/support/unit/fixtures.ts`: `aProblem(status, errors)` builds the rejected API problems.
- Also uses `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`, for the real app plugins and routes.

## Notes
- The spy must be installed before mount because the view destructures the store action at setup.
- `data-test` attributes land on Vuetify's wrapper element, so values are set on the nested `input`.
- The second argument to `requestPasswordReset` is the antibot token. It is `undefined` here because no module contributes a `human-check`. The solved-token case is in `signup-antibot.spec.ts`.
- The field-error fixture mimics what `onResponseReject` passes on, with `details.field` lifted to `field`.
