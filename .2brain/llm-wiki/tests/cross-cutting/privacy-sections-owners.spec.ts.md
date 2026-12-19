---
source: tests/cross-cutting/privacy-sections-owners.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T13:39:42.733265+00:00
=======
generated_at: 2026-12-19T06:27:50.985612+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/privacy-sections-owners.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
A single Vitest spec, run on every build tier, that checks which modules contribute items to the privacy page's red-box checklist. It mounts `site`'s `PrivacyPage` with the `privacy-sections` slot contributions from every enabled module. It then asserts that the page shows `site`'s own item plus one item for each owner module present in the build, and nothing for modules the build lacks. The `// requires-module: site` header marks the spec as requiring the `site` module.

## Key elements
- `vi.mock('@/infrastructure/config.ts', …)`: replaces the config module (`src/infrastructure/config.ts`) with a bare `publicConfig` ref, a stubbed `loadConfig` that resolves, and a stubbed `resetConfig`.
- `OWNERS`: maps each contributing module name to a phrase from the English description it adds:
  - `account`: "what happens when someone deletes their account"
  - `orders`: "when an order is held for review"
  - `tasks`: "the copies kept of contact-form messages"
- The single test, "lists the site item and one per owner module the build has, and none of the others", does the following:
  - Loads the `en` locale and sets `publicConfig.value = configAnswer()`.
  - Mounts `PrivacyPage` with the `vuetify` and `i18n` plugins. It provides `SLOTS_KEY` with `collectModuleSlots(enabledModules)` and stubs `StaticPageLinks` and `BrowserStorageTable`.
  - Computes `present`, the `OWNERS` names that appear in `enabledModules`.
  - Reads checklist items through `[data-test="legal-checklist-item"]`, using the helpers `items()` and `saying(phrase)`, which counts the items containing a phrase.
  - Uses `vi.waitFor` until each present owner's phrase appears exactly once, then calls `flushPromises()`.
  - Asserts that `site`'s item ("right to complain to the data-protection authority") appears once. It also asserts that each owner phrase appears once if the module is present and zero times otherwise.

## Relationships
- `tests/support/unit/config-answer.ts`: supplies `configAnswer()`, the fake public-config payload assigned to the mocked `publicConfig`.
- It imports the real `PrivacyPage`, `i18n`/`loadLocale`, `collectModuleSlots`, `SLOTS_KEY`, `enabledModules`, and `vuetify` from the app (`@/…`).

## Notes
- The contributions are lazy components, so the test waits with `vi.waitFor` for their chunks to render before asserting.
- The expected items depend on `enabledModules`. The same file works on every tier, and a module missing from the build is expected to add nothing.
- Adding a new module that contributes to `privacy-sections` means adding an entry to `OWNERS`.
>>>>>>> core
