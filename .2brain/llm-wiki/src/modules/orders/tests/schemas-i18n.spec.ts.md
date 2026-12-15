---
source: src/modules/orders/tests/schemas-i18n.spec.ts
source_sha256: f4977e74361c2dbea8beff38700a22ebf3a59e78beb58a706fbe3b5b47c17c57
context_sha256: e635689e199577994ea52b6e3940916a27a99fedb4532ed9aa7e60c1c998b609
generated_at: 2026-12-14T12:02:05.700136+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/schemas-i18n.spec.ts

## Purpose
A Vitest spec that checks the orders module's Zod schemas and its Italian locale dictionary agree. It uses the real vue-i18n instance, with modules wired in the way `src/main.ts` does. It parses invalid values through the schemas and asserts that the messages follow the active locale. It doesn't re-prove the thunked-message mechanism. That is covered once, with an invented schema, in `tests/cross-cutting/schemas-i18n.spec.ts`. This file covers only orders-specific facts, so removing the module folder also removes this coverage.

## Key elements
- `setLocale(locale)`: calls `loadLocale` from `@/i18n`, then awaits `nextTick()`.
- `messagesOf(schema, value)`: runs `safeParse` and returns the issue messages, or `[]` if parsing succeeds.
- `describe('orders schema messages')`:
  - `beforeAll` calls `wireModulesIntoCore()` and sets the locale to `en`.
  - `afterEach` resets the locale to `en`.
- Three tests, each switching to `it` first:
  - `ordersSchema` with a bad email produces `orders-form.email-invalid`.
  - `orderCreateSchema` with a bad email and empty `items` produces `orders-form.email-invalid` and `order-create-page.error-no-lines`.
  - `shippingAddressCorrectionSchema` gives `shipping-address-form.error-required` for an empty `street`. A 21-character `zip` gives `error-too-long` with `{max}` replaced by `20`.

## Relationships
- `src/modules/orders/schemas.ts` (imported as `../schemas`): supplies `ordersSchema`, `orderCreateSchema` and `shippingAddressCorrectionSchema`, the schemas under test.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` registers the modules' locale dictionaries and related wiring on the real i18n instance. It is imported by relative path.

## Notes
- Expected Italian strings are read from the orders module's Italian locale JSON dictionary, not hard-coded. A missing key shows up as `undefined`, and the `arrayContaining`/`toEqual` assertions then fail.
- The spec deliberately uses the real i18n instance rather than a mocked `t`. A mock would still pass if a message were frozen in the wrong language.
- The first two tests use `arrayContaining`. The shipping-address tests use exact equality, so each must yield exactly one message.
- `afterEach` restores `en`, so the locale doesn't leak between tests.
