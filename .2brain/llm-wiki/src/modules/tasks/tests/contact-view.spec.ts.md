---
source: src/modules/tasks/tests/contact-view.spec.ts
source_sha256: 7533f1695fb32296c883c18029f4ba1866932e7dcf0bae0e18e79fbd9ac941d3
context_sha256: c19a9db5b91ae8ab62a6a7f3858b0bc325644c6ba4da1863868784ab019d2e5e
generated_at: 2026-12-14T13:00:25.660742+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/contact-view.spec.ts

## Purpose
Vitest spec that mounts the real `Contact.vue` page and checks how it turns the visitor's URL and input into a `submitContact` call. It covers pre-filling from an order page's link, ignoring unknown categories, omitting untouched fields, the support-address and privacy lines, the post-send notification, and the human-check token header. `submitContact` is spied at the tasks store, so no submit request is made.

## Key elements
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator` so the only request the page makes (`GET /config`) is answered with a parsed fixture from `configAnswer({ supportEmail: 'help@shop.example' })`.
- `router`: a real app router built from `collectModuleRoutes(enabledModules)` under `/:locale`.
- `routerWithoutSite`: the same router with the `site` module filtered out, for a build with no privacy page.
- `openContact(address, humanChecks?, usedRouter?)`: spies `useTasksStore().submitContact` before mount, navigates to `address`, then mounts `Contact` with the router, vuetify and i18n. It provides human checks via `provideHumanChecks`. It returns `{ submit, wrapper }`.
- `fillAndSend(wrapper)`: fills the email, subject and message fields through `data-test` selectors, submits the form and flushes promises.
- `SOLVED_TOKEN`: the token (`'contact-token'`) that the stub human check emits.
- `beforeEach`: calls `resetConfig()`, sets a fresh Pinia and loads the `en` locale.
- Test cases:
  - `category` and `reference` query params are sent.
  - An unknown category is left `undefined`.
  - Neither field is sent when the link names nothing.
  - The support `mailto:` line and the privacy line are shown.
  - The privacy line is absent without the `site` module.
  - A notification mentions "answer at ada@example.com".
  - The human-check token is sent as the `antibot-challenge-token` header.
  - No header is sent when no module contributes a human check.

## Relationships
- `src/modules/tasks/views/Contact.vue`: the component under test, mounted as-is.
- `src/modules/tasks/store.ts`: `useTasksStore().submitContact` is spied and mocked. Its call arguments are asserted: the payload first, then options with `headers`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to wire modules into the core.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` builds the mocked HTTP response.
- `tests/support/unit/config-answer.ts`: `configAnswer` supplies the `/config` body that holds the support email.
- `tests/support/unit/human-check-stub.ts`: `provideHumanChecks` and `solvedHumanCheck` simulate modules contributing to the `human-check` slot.

## Notes
- The store spy must be set up before mounting, which is why `openContact` does both.
- The "no human check" case passes `[]` to simulate a build without `antibot`. The form is still sent, and the second argument to `submitContact` is `undefined`.
- Notification text is read from `useNotificationsStore` in `@guebbit/vue-toolkit`.
