---
source: src/ui/organisms/FormCard.vue
generated_at: 2026-12-19T11:58:06.201822+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/FormCard.vue

## Purpose
A reusable card for single-form pages: the fields, one submit button, and an optional text link back. It exists because the create pages (`ProductCreate`, `UserCreate`) shared the same skeleton and differed only in their fields and script. The page owns its layout, so the card does not use `LayoutDefault` (same reasoning as its sibling `ItemDetailLayout`).

## Key elements
- **`SIZE_CLASSES`**: maps `size` to a width class: `md` → `max-w-md` (narrow auth card), `xl` → `max-w-xl` (wide create-form card).
- **Props**:
  - `submitLabel` (required, already translated).
  - `backTo` (a `RouteLocationRaw`) and `backLabel`. The back link renders only when both are set.
  - `size` (default `xl`).
  - `submitColor` (default `primary`; destructive actions pass `error`).
  - `submitTest`, the `data-test` hook of the submit button.
  - `loading`: the button spins and is disabled, so a second submit is refused.
- **Slots**:
  - `before`: above the form.
  - default: the fields.
  - `after-submit`: inside the form, under the button (e.g. the blocking error).
  - `footer`: below the form (e.g. OAuth buttons).
- **Emit `submit`**: fired on form submit (`@submit.prevent`). The page owns validation and the actual submitting.
- **Exposed `formElement`**: a ref to the `<form>` element.

## Relationships
- Uses `routerLinkI18n` from `@/i18n/router-link.ts` to add the locale prefix to `backTo`.
- Uses Vuetify components (`v-card`, `v-btn`).
- `formElement` is exposed so `useStructureFormValidation` can focus the first invalid field inside the form.
- The listed graph neighbors (`scripts/audit/check-clean.ts`, `scripts/mutation/baseline.ts`, `tests/support/e2e/touch.ts`) are not referenced in the file. Any link to them is indirect.

## Notes
- The form is `novalidate`, so browser validation is off and the page must validate itself.
- The submit button is `block`, `size="large"`, `type="submit"`.
- Labels are expected to be translated before being passed in.
- The card uses the `narrow-column` class, with `p-8` padding.
