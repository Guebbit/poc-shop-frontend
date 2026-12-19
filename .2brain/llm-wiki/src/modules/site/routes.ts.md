---
source: src/modules/site/routes.ts
source_sha256: 8346fedee2e18c17f52d79f9cbfa0f9c9f844f12745182f15bc741a76bd505da
context_sha256: 217220c9a86d2ddfe8f933f8a9e484d91b9616da59d31b2d47cb9d3f02ba5b5d
generated_at: 2026-12-19T11:44:48.740663+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/routes.ts

## Purpose
Defines the route table for the site module. It contributes two prose pages: the privacy page and the legal notice. The module doc comment describes them as the pages that say who runs the site and what it leaves in a visitor's browser.

## Key elements
- **Default export**: an array of `RouteRecordRaw` entries, checked with `satisfies RouteRecordRaw[]`. It holds every route the module contributes.
  - `privacy` route: path `privacy`, name `staticPageRouteName('privacy')`, `meta.title` set to the i18n key `static-pages.privacy.title`. It lazy-loads `src/modules/site/views/PrivacyPage.vue`.
  - `legal` route: path `legal`, name `staticPageRouteName('legal')`, `meta.title` set to `static-pages.legal.title`. It lazy-loads `src/modules/site/views/LegalPage.vue`.
- **`staticPageRouteName`**: imported from `src/infrastructure/static-pages.ts`. It generates the route names.

## Relationships
- `src/modules/site/module.ts` is the module's neighbor in the dependency graph. This file's default export is the module's route contribution, so `module.ts` most likely registers it. This file does not import `module.ts`.

## Notes
- Paths are relative (no leading `/`), so they resolve against whatever parent route the module's routes are mounted under.
- The `meta.title` values are translation keys, not literal text.
- Both views are code-split through dynamic imports.
