---
source: src/modules/locales/tests/entity-translations-stale.spec.ts
source_sha256: a0af4950ae1ba13f2129cbb537b34640eaec83e8d12b98e6ed0591957985cf0b
context_sha256: daafbc178d4fca43c6262a4b2053d39dddc47a2cd5f1179c178710992a644781
generated_at: 2026-12-19T11:27:52.212249+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/entity-translations-stale.spec.ts

## Purpose
A Vitest spec covering the stale-save path of the `EntityTranslations` screen. When saving translations gets a 412 response (the entity was edited after the screen loaded), the screen should show a warning in place and offer a "reload latest" action. That action must re-read the rows from the store. It must not resend the save.

## Key elements
- **`store`** (`vi.hoisted`): spies for `fetchEntityTranslations` and `saveEntityTranslations`. Tests use them to count calls.
- **Mocks**:
  - `vue-router`: `useRoute` returns `{ entityType: 'product', id: 'p1' }`.
  - The session store module: `useSessionStore` returns `can: () => true` and `isAuth: true`.
  - The locales store module: `useLocalesStore` returns `capabilities` and `fallbackLocale` as refs (the screen reads them via `storeToRefs`), a `fetchLanguages` that resolves `[]`, and the spies above.
- **`TabsStub`**: an inert component that renders an empty `div`. It replaces `TranslationTabs`.
- **`beforeEach`**:
  - Sets up a fresh Pinia.
  - Resets the fetch spy to resolve one `name` field with an `it` translation.
  - Resets the save spy to reject with `aProblem(412, [{ code: 'PRECONDITION_FAILED', ... }])`.
  - Calls `loadLocale('en')`.
- **Test** `warns on a 412 and reloads the rows on request, without resending the save`:
  - Mounts the view with the `vuetify` and `i18n` plugins, `TranslationTabs` stubbed and `RouterLink` stubbed.
  - Clicks `[data-test=entity-translations-save]`, then `[data-test=entity-translations-reload-latest]`.
  - Asserts that save was called once and fetch twice (initial load plus reload).

## Relationships
- **`src/modules/locales/views/EntityTranslations.vue`**: the component under test. The spec relies on its `data-test` hooks for the save and reload-latest buttons, and on the `TranslationTabs` child it stubs.
- **`tests/support/unit/fixtures.ts`**: provides `aProblem`, used to build the 412 problem-details rejection.

## Notes
- The spec checks only call counts. It does not assert that the warning text is visible.
- The save spy rejects on every call, but the test expects only one save call.
