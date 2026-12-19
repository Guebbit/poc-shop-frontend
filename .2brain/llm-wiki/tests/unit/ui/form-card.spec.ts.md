---
source: tests/unit/ui/form-card.spec.ts
generated_at: 2026-12-19T12:32:21.776197+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/form-card.spec.ts

## Purpose
Unit tests for `FormCard.vue` (`src/ui/organisms/FormCard.vue`), the card that `ProductCreate` and `UserCreate` submit through. The tests don't cover markup. They cover the seam where the `<form>` sits one level below the page that owns the form state, and `useAppForm` reaches it through `defineExpose`. If that link breaks, nothing fails visibly. Errors still show, but focus never moves, so screen-reader users submit into silence.

## Key elements
- `router`: a memory-history `vue-router` instance with a single `ProductsList` route (`/:locale/products`). The card mounts under it.
- `BACK_LINK`: default props (`backTo` pointing at `ProductsList`, plus `backLabel`).
- `mountCard(props, slots)`: mounts `FormCard` with `submitLabel: 'Save'` and a default slot holding `<input class="field">`. It installs the Vuetify and router plugins.
- `exposedFormOf(wrapper)`: reads `formElement` from `wrapper.vm.$.exposed`, which is what a parent's template ref receives. It deliberately avoids `wrapper.vm`, because a closed `<script setup>` component exposes its bindings through `vm` even without `defineExpose`. The assertion would then pass with the `defineExpose` deleted. An ESLint disable comment covers the internal `.$` access.
- `describe('FormCard — the seam between the page and its form')`:
  - The exposed `formElement` is the actual `<form>` element, not a wrapper around it.
  - Slotted fields are rendered inside that element.
  - A `submit` event on the form emits `submit` once on the component.
- `describe('FormCard — size, back link and slots')`:
  - The card defaults to `max-w-xl` and uses `max-w-md` with `size="md"`.
  - It renders no back link and no "Back" text without a target.
  - Slots appear in this order: `before`, fields, submit button (`Save`), `after-submit`, `footer`. The `after-submit` slot is inside the `<form>` and the `footer` slot is outside it.
  - `submitColor` and `submitTest` give the button a `data-test` hook and a `bg-error` class.

## Relationships
- This file has no graph neighbors. It imports `FormCard.vue` and the `@/ui/vuetify` plugin directly, but neither is a tracked dependency here.
- The header comment refers to `useAppForm`, which consumes the exposed `formElement`, and to `tests/cross-cutting/form-idiom`. That test checks a page passes a `formElement`. This file checks the card exposes one. Neither is imported here.

## Notes
- The slotted fields must stay inside the exposed `<form>`, because focus is found by querying that container.
- The "no back link" test and the slot-order test call `mountCard({})`, which skips `BACK_LINK`.
- The slot-order test uses `toSorted`.
