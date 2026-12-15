---
source: tests/unit/ui/form-card.spec.ts
generated_at: 2026-12-14T15:09:12.741757+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/form-card.spec.ts

## Purpose
Unit tests for `FormCard.vue` (`src/ui/organisms/FormCard.vue`), the card that `ProductCreate` and `UserCreate` submit through. The tests pin the seam between a page and the form: the `<form>` lives inside `FormCard`, and `useAppForm` reaches it through `defineExpose`. If that exposure breaks, errors still display but focus never moves, which silently fails screen-reader users.

## Key elements
- `router`: memory-history Vue Router with a `ProductsList` route (`/:locale/products`), installed alongside Vuetify when mounting.
- `BACK_LINK`: default props (`backTo` to `ProductsList`, `backLabel`).
- `mountCard(props, slots)`: mounts `FormCard` with `submitLabel: 'Save'`, a default slot containing `<input class="field">`, and the `vuetify` and router plugins.
- `exposedFormOf(wrapper)`: reads `formElement` from `wrapper.vm.$.exposed` instead of `wrapper.vm`. A `<script setup>` component is closed, so `wrapper.vm` reaches bindings whether or not they are exposed. A check through it would pass even with `defineExpose` removed.
- Suite "the seam between the page and its form":
  - The exposed `formElement` is the actual `<form>` element, not a wrapper around it.
  - Slotted fields render inside that element.
  - A `submit` event on the form emits `submit` once.
- Suite "size, back link and slots":
  - The default size is `max-w-xl`, and `size="md"` gives `max-w-md`.
  - No back link renders without a target.
  - Slot order is before, fields, submit, after-submit, footer. `after-submit` is inside the `<form>`, and `footer` is outside it.
  - `submitColor` and `submitTest` reach the button (`bg-error` class, `data-test` hook).

## Relationships
No graph neighbors are listed. The file imports `FormCard.vue`, the `@/ui/vuetify` plugin, `@vue/test-utils`, `vue-router` and `vitest`. The header comment says `tests/cross-cutting/form-idiom` checks that a page passes a `formElement`. This file checks that the other end exists.

## Notes
- `exposedFormOf` uses `wrapper.vm.$.exposed`, an internal Vue API. This is deliberate, and an ESLint `no-unsafe-member-access` suppression covers it.
- The back-link test passes `{}` as props to drop the default `BACK_LINK`, so the "Back" text and anchors should be absent.
- The slot-order test relies on `Array.prototype.toSorted`.
