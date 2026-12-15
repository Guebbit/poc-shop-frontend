---
source: tests/cross-cutting/terms-sections-owners.spec.ts
generated_at: 2026-12-14T13:40:51.303927+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/terms-sections-owners.spec.ts

## Purpose
A Vitest spec that checks which modules add items to the Terms page's checklist (the "red box"). It mounts `account`'s `TermsPage` with the `terms-sections` contributions of every enabled module. It asserts that each module present in the build adds its item or items, and that modules missing from the build add none. One file covers every build tier, and it only runs when the `account` module exists (`// requires-module: account`).

## Key elements
- `OWNERS`: a map from module name to the English phrases its checklist items must contain.
  - `payments`: "the prices and payment"
  - `delivery`: "the delivery"
  - `inventory`: "the preorder limit"
  - `shop`: "the backorder promise" and "Accessibility statement"
  - `returns`: "the right of withdrawal" and "the 2-year legal guarantee"
  - `orders`: "pausing new orders after repeated cancellations"
- `wireModulesIntoCore()`: called at module load, before the mock.
- `vi.mock('@/infrastructure/config.ts')`: replaces `publicConfig` with an empty `ref`, and replaces `loadConfig` and `resetConfig` with mocks.
- The single test, "lists one item per phrase of each owner module the build has, and none of the others":
  - It loads the `en` locale and sets `publicConfig.value = configAnswer()`.
  - It mounts `TermsPage` with the `vuetify` and `i18n` plugins. It provides `SLOTS_KEY` as `collectModuleSlots(enabledModules)` and stubs `StaticPageLinks`.
  - It computes `present`, the `OWNERS` modules that appear in `enabledModules`.
  - Its helpers are `items()`, which returns the text of each `[data-test="terms-checklist"] > li`, and `saying(phrase)`, which counts the items containing a phrase.
  - It uses `vi.waitFor` to wait for the lazy contribution components to render, then calls `flushPromises`.

## Assertions
- Each phrase appears exactly once if its owner module is present, and zero times otherwise.
- `#terms-withdrawal` exists only if `returns` is present. `#terms-delivery` exists only if `delivery` is present. The comment says the cart links to these sections by hash.
- The `[data-test="terms-checklist"]` list exists only if at least one owner is present.

## Relationships
- `tests/support/unit/config-answer.ts`: supplies `configAnswer()`, the fake public config value assigned to the mocked `publicConfig`.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore()`, which wires the modules into the core before the page is mounted.

## Notes
- The contributions are lazy components, so the test must wait (`vi.waitFor`) before asserting.
- Phrases are matched against the English text, so the test depends on the `en` locale strings.
- The test also imports app code through aliases: `@/modules` (`enabledModules`), `@/kernel/registry` (`collectModuleSlots`), `@/kernel/slots` (`SLOTS_KEY`), `@/i18n`, `@/ui/vuetify`, and `@/modules/account/views/TermsPage.vue`. The config mock targets `@/infrastructure/config.ts`.
