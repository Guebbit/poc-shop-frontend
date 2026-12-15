---
source: src/modules/cart/tests/cart-line-card.spec.ts
source_sha256: 4fc1505b7ef3ee44b9ea587ce4b629b58f2a48ced9157f24da9467dad2656666
context_sha256: 7f7a2f8c7ef01dd0d538f092a9c3790b60e187745f19c3bd129b43da56515456
generated_at: 2026-12-14T10:54:15.750805+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-line-card.spec.ts

## Purpose
Vitest spec for `CartLineCard.vue`, which renders one line of either cart. The card holds no business rules, so the tests pin its presentation contract. They check that flags disable the right buttons, that moves are emitted as events with a delta, that test hooks follow the prefix, that no price renders until one is known, and that the line shows the given picture or a placeholder.

## Key elements
- `beforeAll(() => loadLocale('en'))`: loads the English locale so formatted numbers are predictable.
- `mountCard(props, badges)`: mounts the card with default props (title `Shirt`, quantity 2, unit price `10.00`, `EUR`, both steppers enabled, `testPrefix: 'cart'`). Overrides are merged over the defaults. An optional `badges` string is passed as the `badges` slot. The vuetify and i18n plugins are installed.
- Test cases:
  - **Hooks:** every `data-test` hook (`item`, `decrease`, `increase`, `remove`, `line-price`) is built from `testPrefix`, checked with `guest-cart`.
  - **Disabling:** `canDecrease` and `canIncrease` each disable only their own button.
  - **Events:** clicking decrease, increase and remove emits `step` with `[-1]` then `[1]`, and emits `remove` once.
  - **Price visibility:** the line price contains `×` when `unitPrice` is set and is absent when `unitPrice` is `undefined`.
  - **Line total:** a table-driven `it.each` checks the total (unit price × quantity). It covers `EUR` 19.99×3 → `59.97`, `JPY` 500×3 → `1,500` and `KWD` 1.234×2 → `2.468`. The text after `=` is compared.
  - **Image:** with `imageUrl`, the `lazy-image` has no `data-placeholder` and its `img` src contains the URL. Without it, `data-placeholder="true"` and the src is `public/images/no-image-placeholder.svg`.
  - **Badges slot:** slot content renders inside the `[role=status]` element.

## Relationships
- Mounts and tests `src/modules/cart/components/CartLineCard.vue` through its props (`title`, `quantity`, `unitPrice`, `currency`, `canDecrease`, `canIncrease`, `testPrefix`, `imageUrl`), its `step` and `remove` events, and its `badges` slot.
- Also imports `@/ui/vuetify` and `@/i18n` (`i18n`, `loadLocale`), which supply the plugins the component needs.

## Notes
- Price assertions depend on the English locale: `,` groups thousands and `.` is the decimal mark.
- Currency decimal places are exercised with 0-decimal (`JPY`) and 3-decimal (`KWD`) cases, and the totals are expected at "the price text's own places".
- The `[data-test=lazy-image]` hook is not built from `testPrefix`.
