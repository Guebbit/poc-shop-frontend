---
source: src/ui/organisms/FormCard.vue
<<<<<<< HEAD
source_sha256: 30803736b880e3bbcde419c7ea43f46cc4e9a4fb2fa1e1a6877348e56034de9f
context_sha256: 0c5dc6b206405775db0a242e2aa7ad2f66e531ad84bd536dd7739244d5cd9116
generated_at: 2026-12-14T13:31:27.819039+00:00
=======
generated_at: 2026-12-19T06:25:17.907440+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/FormCard.vue

## Purpose
<<<<<<< HEAD
A reusable card for single-form pages. It renders the fields, one submit button and an optional text link back, so views like `ProductCreate` and `UserCreate` only supply their own fields and script. It is a sibling of `ItemDetailLayout`. It doesn't use `LayoutDefault`, because the page owns its layout.

## Key elements
- **Props**
  - `submitLabel` (required): the already-translated submit button text.
  - `backTo` and `backLabel`: the text link under the form. It renders only when both are set.
  - `size`: `'xl'` (default, `max-w-xl`) or `'md'` (`max-w-md`), taken from the `SIZE_CLASSES` map.
  - `submitColor`: defaults to `'primary'`. A destructive action passes `error`.
  - `submitTest`: sets `data-test` on the submit button.
  - `loading`: makes the button spin and disables it, so a second submit is refused.
- **Slots**
  - `before`: above the form.
  - default: the fields.
  - `after-submit`: inside the form, under the button, e.g. the blocking error.
  - `footer`: below the form, e.g. OAuth buttons.
- **Emit**: `submit` fires on form submit. The page owns validation and does the actual submitting.
- **Exposed**: `formElement`, a ref to the `<form>`.
- **Template**: a `v-card` with the `narrow-column p-8` classes. Inside it is a `novalidate` form with `@submit.prevent`, and the submit is a block, large `v-btn`.

## Relationships
- None of the graph neighbors (`scripts/audit/check-clean.ts`, `scripts/mutation/baseline.ts`, `tests/support/e2e/touch.ts`) is referenced in this file, so no interaction with them is visible here.
- `formElement` is exposed for `useStructureFormValidation`, which focuses the first invalid field inside the form. The page holding the form state is a level above the element.

## Notes
- The form uses `novalidate`, so validation is left to the page and not the browser.
- `backLabel` and `submitLabel` must be translated before they are passed in.
- The `after-submit` slot name is kebab-case, so it needs an ESLint naming-convention disable.
=======
A Vue single-file component that renders the card for a single-form page: the fields, one submit button, and an optional text link back. It exists because the create pages (`ProductCreate`, `UserCreate`) shared the same skeleton (card width, `novalidate` form, block submit button, centred text link) and differed only in their fields. It is a sibling of `ItemDetailLayout` and deliberately does not use `LayoutDefault`, because the page owns its layout.

## Key elements
- **`SIZE_CLASSES`**: maps `size` to a width class. `md` is `max-w-md` (narrow auth card) and `xl` is `max-w-xl` (wide create-form card).
- **Props**:
  - `submitLabel` (required, already translated).
  - `backTo` (`RouteLocationRaw`) and `backLabel`.
  - `size` (default `xl`).
  - `submitColor` (default `primary`; a destructive action passes `error`).
  - `submitTest` (the button's `data-test` hook).
  - `loading`.
- **Slots**:
  - `before`: above the form.
  - default: the fields.
  - `after-submit`: inside the form, under the button (e.g. the blocking error).
  - `footer`: below the form (e.g. OAuth buttons).
- **Emit `submit`**: fired on form submit, with `.prevent` applied. The page owns validation and the actual submitting.
- **Exposed `formElement`**: a ref to the `<form>`. `useStructureFormValidation` uses it to focus the first invalid field.
- **Template**: a `v-card` (classes `narrow-column p-8` plus the size class) containing the form and a `v-btn type="submit"`. When `loading` is true, the button shows a spinner and is disabled.

## Relationships
- The graph neighbors `scripts/audit/check-clean.ts`, `scripts/mutation/baseline.ts` and `tests/support/e2e/touch.ts` are not referenced in this file's content. Any link to them is through tooling or tests, not through code here.
- Documented as a sibling of `ItemDetailLayout`.
- Consumed by the create pages (`ProductCreate`, `UserCreate`) and by `useStructureFormValidation`, which reads the exposed `formElement`.

## Notes
- The back link renders only when both `backTo` and `backLabel` are set. The locale prefix is added to `backTo` by `routerLinkI18n` from `@/i18n/router-link.ts`.
- `novalidate` turns off native browser validation, so the parent must validate.
- The label props expect strings that are already translated, and the component does no i18n lookup itself.
- `loading` both disables the submit button and shows its spinner, so a second submit is refused.
- The kebab-case `after-submit` slot name needs an ESLint naming-convention disable comment in `defineSlots`.
>>>>>>> core
