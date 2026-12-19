---
source: tests/cross-cutting/terms-sections-owners.spec.ts
generated_at: 2026-12-19T12:02:58.456512+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/terms-sections-owners.spec.ts

## Purpose
A single Vitest spec, run on every tier, that checks the Terms page checklist (the "red box"). It mounts `account`'s `TermsPage` with the `terms-sections` contributions from all enabled modules. It asserts that each module present in the build adds exactly one item per phrase it owns, and that modules absent from the build add nothing. The file is gated by `// requires-module: account`.

## Key elements
- `OWNERS`: a `Record<string, string[]>` that maps module names to English phrases their checklist items contain:
  - `payments`: "the prices and payment"
  - `delivery`: "the delivery"
  - `inventory`: "the preorder limit"
  - `shop`: "the backorder promise" and "Accessibility statement"
  - `returns`: "the right of withdrawal" and "the 2-year legal guarantee"
  - `orders`: "pausing new orders after repeated cancellations"
- The single test, `lists one item per phrase of each owner module the build has, and none of the others`:
  - Loads the `en` locale and sets `publicConfig` to `configAnswer()`.
  - Mounts `TermsPage` with the `vuetify` and `i18n` plugins. It provides `SLOTS_KEY` as `collectModuleSlots(enabledModules)` and stubs `StaticPageLinks`.
  - Computes `present`, the `OWNERS` modules that appear in `enabledModules`.
  - Uses `vi.waitFor` to wait for the lazy contribution components to render. Each present module's phrases must appear exactly once.
  - After `flushPromises`, expects each phrase to appear once if its module is present and zero times otherwise.
  - Expects `#terms-withdrawal` to exist only if `returns` is present, and `#terms-delivery` only if `delivery` is present.
  - Expects `[data-test="terms-checklist"]` to exist only if at least one owner is present.
- Local helpers: `items()` returns the text of the `[data-test="terms-checklist"] > li` elements. `saying(phrase)` counts the items that contain that phrase.
- `vi.mock('@/infrastructure/config.ts')` replaces `publicConfig` with an empty `ref`, and stubs `loadConfig` and `resetConfig`. This is the mock for `src/infrastructure/config.ts`.

## Relationships
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module top level, before the mock and the test. It wires the build's modules into the core.
- `tests/support/unit/config-answer.ts`: `configAnswer()` supplies the value assigned to the mocked `publicConfig`.
- Beyond those two neighbors, it imports application code through `@/` aliases: the `TermsPage` view from the `account` module, `collectModuleSlots` from `@/kernel/registry`, `SLOTS_KEY` from `@/kernel/slots`, `enabledModules` from `@/modules`, the `i18n`/`loadLocale` helpers from `@/i18n`, and `vuetify` from `@/ui/vuetify`.

## Notes
- The expected set of items depends on which modules the build includes, so the same file asserts different things per tier or build.
- The sale contributions are lazy components, so the test waits on `vi.waitFor` before asserting.
- The `#terms-withdrawal` and `#terms-delivery` ids ride on the owners' items. The test comments say the cart links to these sections by hash.
