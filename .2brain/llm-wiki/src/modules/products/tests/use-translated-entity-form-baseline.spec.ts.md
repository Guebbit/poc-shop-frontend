---
source: src/modules/products/tests/use-translated-entity-form-baseline.spec.ts
source_sha256: b8da244e4ca6c6016b507d028878572825d550a48919a51b7cb41a60129270ca
context_sha256: 867133c7973e44dff054310fe5c3a9e52496b97c662fd0b64a3f4afcf3fab8d4
generated_at: 2026-12-14T12:31:29.364540+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/use-translated-entity-form-baseline.spec.ts

## Purpose
A Vitest spec that pins one behavior of `useTranslatedEntityForm`. An untouched create form must still read as clean (not dirty) after the fallback language arrives and its blank tab is seeded. Without this, the leave guard would ask for confirmation when a visitor leaves an empty form.

## Key elements
- `PriceForm`: the test form shape, with a `price` number and a `translations` record keyed by locale (`title`, `description`).
- `noReport` / `renderNothing`: no-op stand-ins for `reportSubmitError` and the host component's render function.
- `mountForm()`: mounts a render-nothing host component whose `setup()` calls `useTranslatedEntityForm<PriceForm>`. It uses `initial: { price: 0, translations: {} }`, a zod schema, `formElement: () => undefined`, `seedFallback: true`, and a `fallbackLocale` ref. It mounts with the `createPinia()` and `i18n` plugins. It returns `{ form, fallback }`. Setting `fallback.value` mimics `GET /locales` landing.
- Test cases in the `describe` block:
  - **Untouched form stays clean:** after `fallback` is set to `'en'` and `nextTick` runs, `translations` has exactly the key `en` and `isDirty` is `false`.
  - **Typing makes it dirty:** after seeding, assigning `translations = { en: { title: 'Basket', description: '' } }` makes `isDirty` `true`.
  - **Edited form keeps its baseline:** setting `price = 5` before the fallback arrives leaves `isDirty` `true` after seeding.

## Relationships
- Imports and exercises `useTranslatedEntityForm` from `src/modules/products/composables/use-translated-entity-form.ts`. It reads the returned `form` (a ref to the form values) and `isDirty`.
- Uses the app's `i18n` instance from `@/i18n` and a fresh Pinia as global plugins. These presumably satisfy the composable's dependencies.

## Notes
- The composable's return value is captured by assigning to a variable from inside `setup()`. This lets the test read state without rendering anything.
- Only `await nextTick()` is used to let the fallback watcher run, so the seeding is expected to happen within one tick.
