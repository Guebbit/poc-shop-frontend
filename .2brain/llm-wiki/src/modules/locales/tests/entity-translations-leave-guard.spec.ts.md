---
source: src/modules/locales/tests/entity-translations-leave-guard.spec.ts
generated_at: 2026-12-19T11:27:39.285032+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/entity-translations-leave-guard.spec.ts

## Purpose
Vitest spec that checks the `isDirty` ref the `EntityTranslations` screen passes to `useLeaveGuard`. It should be clean after load, dirty after an edit, an opened tab, or a tab marked for removal, and clean again when values return to what the server holds.

## Key elements
- `guard` (`vi.hoisted`): captures the `isDirty` ref that the screen hands to the mocked `useLeaveGuard`, so tests can read `guard.isDirty?.value`.
- Mocks:
  - `src/ui/composables/use-leave-guard.ts` (imported as `@/ui/composables/use-leave-guard.ts`): records `isDirty` and returns a no-op `markSaved`.
  - `vue-router`: `useRoute` returns `{ entityType: 'product', id: 'p1' }`.
  - The locales store module (`../store.ts`, relative to the `tests` folder, so `src/modules/locales/store.ts`): a fake `useLocalesStore`. Its `capabilities` and `fallbackLocale` are refs, because the screen reads them through `storeToRefs`. It returns one source field (`name: 'Shoe'`) and one saved `it` translation (`name: 'Scarpa'`).
- `mountScreen()`: mounts `EntityTranslations` with the Vuetify and i18n plugins. It stubs `TranslationTabs` with `TabsStub` and `RouterLink` with `true`.
- `TabsStub`: a stand-in tab bar with three buttons. `add-es` emits `add` with `'es'`. `remove-es` emits `remove` with `'es'`. `remove-it` emits `remove` with `'it'`.
- `beforeEach`: sets a fresh Pinia, resets `guard.isDirty`, and awaits `loadLocale('en')`.
- Test cases:
  - Clean right after load.
  - Dirty after editing the `name` textarea to `'Stivale'`, clean again after setting it back to `'Scarpa'`.
  - Dirty after adding the `es` tab, clean after removing it.
  - Dirty after marking the saved `it` tab for removal.

## Relationships
- Mounts `src/modules/locales/views/EntityTranslations.vue`, the only unit under test. The spec depends on it calling `useLeaveGuard` with a reactive dirty flag. It also depends on its `[data-field=name] textarea` field markup and on its handling of `add` and `remove` events from `TranslationTabs`.

## Notes
- The spec uses the real `i18n` and `vuetify` instances, but it replaces the store, router route, and leave-guard composable.
- `TabsStub` is declared after `mountScreen` in the file. This works because `mountScreen` only references it when called.
