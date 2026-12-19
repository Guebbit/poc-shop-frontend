---
source: tests/cross-cutting/privacy-sections-owners.spec.ts
source_sha256: 5333cd3f956fecee296772087c0142d6582a6716e0610da34f943dc347305953
context_sha256: 2e93e127983d1be9698b39436f6ddc14884a6c2fb368f3ee5a6768d875956096
generated_at: 2026-12-19T12:02:33.799849+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/privacy-sections-owners.spec.ts

## Purpose
A single Vitest spec (requires the `site` module) that checks which modules add items to the privacy page's checklist (the "red box"). It mounts site's `PrivacyPage` with the slots contributed by every enabled module under `privacy-sections`. It then asserts that the page shows site's own item plus one item for each owner module present in the build, and nothing for modules the build lacks. The same file runs on every build tier.

## Key elements
- `vi.mock` of the infrastructure config module: replaces `publicConfig` with an empty `ref`, and stubs `loadConfig` and `resetConfig`.
- `OWNERS`: maps module name to a phrase from the English description that module adds. The entries are `account` (account deletion), `orders` (orders held for review) and `tasks` (copies of contact-form messages).
- The single test, "lists the site item and one per owner module the build has, and none of the others":
  - Loads the `en` locale and sets `publicConfig.value = configAnswer()`.
  - Mounts `PrivacyPage` with the `vuetify` and `i18n` plugins. It provides `SLOTS_KEY` as `collectModuleSlots(enabledModules)` and stubs `StaticPageLinks` and `BrowserStorageTable`.
  - Works out `present`, the `OWNERS` names that appear in `enabledModules`.
  - Uses `items()` to read the text of every `[data-test="legal-checklist-item"]`, and `saying(phrase)` to count the items containing a phrase.
  - Uses `vi.waitFor` until each present owner's phrase appears exactly once, then calls `flushPromises`.
  - Asserts that the site item ("right to complain to the data-protection authority") appears once. It also asserts that each owner phrase appears once if its module is present and zero times if not.

## Relationships
- `tests/support/unit/config-answer.ts`: provides `configAnswer()`, which supplies the fake public-config value assigned to the mocked `publicConfig`.

## Notes
- The owner contributions are lazy components, so the test must wait (`vi.waitFor`) for their chunks to render before it asserts.
- Expectations are derived from `enabledModules`, so the same spec works across build tiers. A new module that adds a privacy item needs an `OWNERS` entry, or it won't be checked.
- The `// requires-module: site` header marks the spec as applicable only to builds that include `site`.
