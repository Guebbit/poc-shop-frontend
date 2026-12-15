---
source: tests/cross-cutting/privacy-sections-owners.spec.ts
generated_at: 2026-12-14T13:39:42.733265+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/privacy-sections-owners.spec.ts

## Purpose
A single Vitest spec, valid on every build tier, that checks which modules contribute items to the privacy page's checklist (the "red box"). It mounts `site`'s `PrivacyPage` with the slots collected from all enabled modules. It asserts that the page shows `site`'s own item plus exactly one item for each owner module present in the build, and none for owner modules the build lacks. The `// requires-module: site` header marks `site` as a prerequisite.

## Key elements
- `vi.mock('@/infrastructure/config.ts', ...)`: replaces the config module with a `publicConfig` ref and stubbed `loadConfig` and `resetConfig`, so the test controls the config the page sees.
- `OWNERS`: maps module names (`account`, `orders`, `tasks`) to a phrase from the English text that each module's privacy item contains.
- The single test, "lists the site item and one per owner module the build has, and none of the others":
  - Loads the `en` locale and sets `publicConfig.value = configAnswer()`.
  - Mounts `PrivacyPage` with the `vuetify` and `i18n` plugins. It provides `SLOTS_KEY` as `collectModuleSlots(enabledModules)` and stubs `StaticPageLinks` and `BrowserStorageTable`.
  - Computes `present`, the `OWNERS` names that appear in `enabledModules`.
  - Defines the helpers `items()`, which returns the text of each `[data-test="legal-checklist-item"]`, and `saying(phrase)`, which counts items containing the phrase.
  - Uses `vi.waitFor` until each present owner's phrase appears exactly once, then `flushPromises`. Contributions are lazy components, so their chunks must render first.
  - Asserts that the site item ("right to complain to the data-protection authority") appears once. For each owner, it asserts the count is 1 if the module is present and 0 otherwise.

## Relationships
- `tests/support/unit/config-answer.ts`: supplies `configAnswer()`, which builds the fake config value assigned to the mocked `publicConfig`.
- It also imports app code that is not among its graph neighbors: `@/kernel/registry` (`collectModuleSlots`), `@/kernel/slots` (`SLOTS_KEY`), `@/modules` (`enabledModules`), `@/i18n` and `@/ui/vuetify`.

## Notes
- The expected items depend on the build, because `OWNERS` is filtered against `enabledModules`. Adding a module that contributes to `privacy-sections` means adding an entry to `OWNERS`.
- The test matches English phrases, so changing the copy breaks it.
