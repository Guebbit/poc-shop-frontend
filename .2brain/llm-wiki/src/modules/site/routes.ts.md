---
source: src/modules/site/routes.ts
generated_at: 2026-12-14T12:47:21.209617+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/routes.ts

## Purpose
Defines the site module's route table: two prose pages, the privacy page and the legal notice. They say who runs the site and what it leaves in a visitor's browser.

## Key elements
- **Default export**: an array of `RouteRecordRaw` entries (checked with `satisfies RouteRecordRaw[]`). It has two routes:
  - `privacy`: named `staticPageRouteName('privacy')`, title key `static-pages.privacy.title`, lazy-loads `src/modules/site/views/PrivacyPage.vue`.
  - `legal`: named `staticPageRouteName('legal')`, title key `static-pages.legal.title`, lazy-loads `src/modules/site/views/LegalPage.vue`.

## Relationships
- Its neighbor `src/modules/site/module.ts` belongs to the same module. This file only exports the routes and doesn't register them itself.

## Notes
- Route names come from `staticPageRouteName`, imported from `@/infrastructure/static-pages.ts`.
- Paths are relative (`privacy`, `legal`, with no leading slash). Whatever mounts these routes decides the final URL prefix.
- Titles are i18n keys in `meta.title`, not literal strings.
- Views are loaded with dynamic `import()`, so each page is code-split.
