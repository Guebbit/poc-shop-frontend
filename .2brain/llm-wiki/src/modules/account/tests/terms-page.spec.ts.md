---
source: src/modules/account/tests/terms-page.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:31:58.232552+00:00
=======
generated_at: 2026-12-19T06:16:54.421369+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/terms-page.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit spec for the `TermsPage` view. It checks that the page shows the Terms version reported by `GET /config` once the config has loaded, that the operator block appears only when a module contributes one, and that the missing-text box lists what modules add to `terms-sections`.

## Key elements
- **`vi.mock('@/infrastructure/config.ts')`**: replaces the config module with a plain `publicConfig` ref, a `loadConfig` mock that resolves, and a `resetConfig` mock.
- **`answerConfig(answer)`**: helper that sets `publicConfig.value`. It casts the ref to `Ref<unknown>` because the real `publicConfig` is a readonly view of the same shape.
- **`beforeEach`**: resets the config answer to `undefined` and awaits `loadLocale('en')`.
- **Tests in `describe('TermsPage')`**:
  - Shows `Version 2026-10` in `[data-test="terms-version"]` when the config answer has `termsVersion: '2026-10'`.
  - Renders no version element before the config has loaded.
  - Renders `[data-test="operator-block"]` only when the `operator-identity` slot has a contributed component.
  - Checks that `legal-placeholder` (the missing-text box) comes before the operator block in the HTML, and that `terms-accessibility` is absent.
  - Checks that `terms-sections` contributions render as `<li>` items inside `legal-missing` → `terms-checklist`, in module order (`from-a`, `from-b`). With no contributions, there is no `terms-checklist`.

## Relationships
- Mounts `src/modules/account/views/TermsPage.vue` with the `vuetify` and `i18n` plugins and `StaticPageLinks` stubbed.
- Uses `configAnswer` from `tests/support/unit/config-answer.ts` to build the config answer, here with `termsVersion`.

## Notes
- Slot contributions are provided as inline template components, via `SLOTS_KEY` (from `@/kernel/slots.ts`) cast `as symbol`, keyed by `operator-identity` and `terms-sections`.
- `publicConfig` from `@/infrastructure/config.ts` is mocked, so the tests drive the page through that ref rather than a real config load.
- The version test calls `flushPromises()` before asserting. The other tests assert synchronously.
=======
Vitest unit spec for the `TermsPage` view. It checks that the page shows the Terms version reported by `GET /config`, renders the operator block only when a module contributes one, opens with the missing-text box, and lists module-contributed `terms-sections` items inside that box.

## Key elements
- **`vi.mock('@/infrastructure/config.ts')`**: replaces the config module with a plain `publicConfig` ref, a `loadConfig` mock that resolves, and a `resetConfig` mock.
- **`answerConfig(answer)`**: sets `publicConfig.value` to a config answer, or to `undefined` to simulate "not loaded". It casts `publicConfig` to `Ref<unknown>` because the mock is a plain ref while the real export is a readonly view.
- **`beforeEach`**: resets the config to `undefined` and calls `loadLocale('en')`.
- **Tests in `describe('TermsPage')`**:
  - With `termsVersion: '2026-10'`, `[data-test="terms-version"]` reads `Version 2026-10`.
  - Before the config loads, no `terms-version` element exists.
  - The `operator-identity` slot contribution renders `[data-test="operator-block"]`. Without it, the block is absent.
  - `legal-placeholder` appears in the HTML before `operator-block`, and `terms-accessibility` does not exist.
  - Components under `terms-sections` render as `<li>` elements, in module order, inside `[data-test="legal-missing"] [data-test="terms-checklist"]`. With no contributions there is no `terms-checklist`.

## Relationships
- **`src/modules/account/views/TermsPage.vue`**: the component under test. It is mounted with the Vuetify and i18n plugins, and `StaticPageLinks` is stubbed.
- **`tests/support/unit/config-answer.ts`**: supplies `configAnswer({ termsVersion })`, which builds the fake `GET /config` payload.

## Notes
- Slot contributions are inline `{ template: ... }` components. They are provided through `SLOTS_KEY` (from `@/kernel/slots.ts`) as `{ [SLOTS_KEY as symbol]: { slotName: [components] } }`.
- Elements are found by `data-test` attributes, not by text or CSS classes.
- Some tests return `flushPromises()` chains, and others assert synchronously after mount.
>>>>>>> core
