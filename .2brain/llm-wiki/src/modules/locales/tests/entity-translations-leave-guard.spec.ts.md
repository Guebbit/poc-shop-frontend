---
source: src/modules/locales/tests/entity-translations-leave-guard.spec.ts
generated_at: 2026-12-14T11:27:06.163512+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/entity-translations-leave-guard.spec.ts

## Purpose
Vitest spec checking that the `EntityTranslations` screen passes `useLeaveGuard` an `isDirty` ref that tracks the translation drafts. The ref should be clean after load, dirty after an edit, an opened tab or a tab marked for removal, and clean again once values match what the server holds.

## Key elements
- `guard` (`vi.hoisted`): holds the `isDirty` ref that the screen passes to the mocked `useLeaveGuard`. Tests read `guard.isDirty?.value`.
- Mock of `src/ui/composables/use-leave-guard.ts` (imported as `@/ui/composables/use-leave-guard.ts`): captures the `isDirty` argument and returns a no-op `markSaved`.
- Mock of `vue-router`: keeps the real module but fixes `useRoute` to `{ entityType: 'product', id: 'p1' }`.
- Mock of the locales module's `store.ts` (imported as `../store.ts`): a fake `useLocalesStore`.
  - `capabilities` and `fallbackLocale` are real refs, because the screen reads them through `storeToRefs`.
  - `fetchEntityTranslations` returns a source (`name: 'Shoe'`, digest `d1`) and one saved `it` translation (`name: 'Scarpa'`).
  - `fetchLanguages` and `saveEntityTranslations` resolve immediately.
- `mountScreen()`: mounts `EntityTranslations` with the `vuetify` and `i18n` plugins. It stubs `TranslationTabs` with `TabsStub` and `RouterLink` with `true`.
- `TabsStub`: a stand-in tab bar with three buttons. `add-es` emits `add` with `es`. `remove-es` and `remove-it` emit `remove` with `es` and `it`.
- `beforeEach`: sets a fresh Pinia, resets `guard.isDirty`, and awaits `loadLocale('en')`.
- Test cases:
  - Clean right after load.
  - Dirty after editing the `name` textarea to `Stivale`, clean again when set back to `Scarpa`.
  - Dirty after adding the `es` tab, clean after removing it.
  - Dirty after removing the saved `it` tab.

## Relationships
- Mounts `src/modules/locales/views/EntityTranslations.vue`, the only graph neighbor and the component under test. It is driven through its `TranslationTabs` child events and the `[data-field=name] textarea` field.
- Replaces the screen's dependencies (leave-guard composable, locales store, route) with mocks. `i18n`/`loadLocale` and `vuetify` come from `@/i18n` and `@/ui/vuetify`.

## Notes
- `TabsStub` is declared with `const` after `mountScreen`, which references it. This works because it is only used when `mountScreen()` runs inside tests.
- Only the argument given to the guard is checked. The mock never exercises real navigation blocking or `markSaved`.
