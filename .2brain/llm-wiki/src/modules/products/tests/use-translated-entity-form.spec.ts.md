---
source: src/modules/products/tests/use-translated-entity-form.spec.ts
source_sha256: 32e6a9002f23f7b1644d2f2bc96f64999f9c2fadeb6f1bc77064db8caaebc8f0
context_sha256: 867133c7973e44dff054310fe5c3a9e52496b97c662fd0b64a3f4afcf3fab8d4
generated_at: 2026-12-14T12:31:43.374544+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/use-translated-entity-form.spec.ts

## Purpose
Vitest spec for `useTranslatedEntityForm`, the language-tab state shared by both product forms. It covers seeding, adding, removing and restoring a translation tab, and what happens when a submit fails.

## Key elements
- **`setup(options)`**: Mounts a throwaway Vue component, with Pinia and the app's `i18n` installed. The component calls `useTranslatedEntityForm` inside `setup()` and returns the composable's result, along with the reactive `fallbackLocale` ref. Each case passes only the options it varies (`fallback`, `seedFallback`, `stored`, `onStale`, `reportSubmitError`). The rest is a minimal form: `initial: { translations: {} }`, a `z.custom` schema and an empty `formElement` ref.
- **`getterOf(value)`**: Turns a value into a constant getter, or `undefined` when there is no value. This matches the shape of the `stored` option.
- **`Harness`**: Type alias for the composable's return type.
- **`renderNothing`**: Render function that returns an empty `div`.
- **`beforeEach`**: Calls `loadLocale('en')`.
- **Tabs tests**:
  - With `seedFallback`, the fallback tab is seeded once the fallback locale becomes known. It is then the only open tab and the active one, with blank `title` and `description`.
  - Without `seedFallback`, no tab is seeded.
  - `handleAddLocale` opens a blank tab and makes it active.
  - `handleRemoveLocale` deletes a tab the server never held, and the active tab falls back to `en`.
  - `handleRemoveLocale` on a stored tab sets its translation to `null` and removes it from `openTags`. Re-adding the locale restores the stored content.
- **Failed-submit tests**:
  - `handleSubmitFailure` does not call `reportSubmitError` when `onStale` returns `true`.
  - `handleSubmitFailure` calls `reportSubmitError` with the error when `onStale` returns `false` and no field can take the error.

## Relationships
Tests `useTranslatedEntityForm` and the `TranslatedForm` type from `src/modules/products/composables/use-translated-entity-form.ts`. The spec only uses the composable's public surface: `openTags`, `activeTab`, `form`, `handleAddLocale`, `handleRemoveLocale` and `handleSubmitFailure`. It also uses the app's `i18n` and `loadLocale` from `@/i18n`.

## Notes
- The composable is run inside a mounted component so it gets a real component context. Pinia and i18n are installed as global plugins for the same reason.
- The "stored" tests set `form.value.translations` by hand to mimic a loaded entity, while the `stored` getter supplies what the server holds. Together these determine whether removal deletes a tab or nulls it.
