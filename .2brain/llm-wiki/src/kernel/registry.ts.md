---
source: src/kernel/registry.ts
source_sha256: 5dcea83f3fc5ff27d7316424c13d4b58029e9ca2c5893638830caa24f8011638
context_sha256: 70b26a6d356e56ecd4df7fb06a86a1e14ae6ac3d8d86e2e0d665be98cf347642
generated_at: 2026-12-19T11:06:24.126501+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/registry.ts

## Purpose
Defines the module registry's types: the `AppModule` manifest and the shapes a module can contribute to the shell (navigation, tours, audit links, event links, development-panel content). A module declares everything the application must do for it in one typed object, so "what does this domain touch" is answerable from one file. `src/modules.ts` lists the enabled modules (generated from the folders), and this file turns that list into a running application. Modules are deliberately not discovered from the filesystem. An explicit list keeps the build statically typed and tree-shakeable, and enabling or disabling a domain is a one-line edit.

## Key elements
- **`AppModule`**: the manifest interface. It has `name` (must match the folder under `src/modules/`) and `routes` (vue-router `RouteRecordRaw[]`, spliced into the localised route tree). Its optional fields are:
  - `navigation`
  - `auditTargets`: audit `targetType` mapped to a route name
  - `auditFlags`: `metadata.<flag>` names, labelled by `audit-flag.<flag>` in the dictionary
  - `eventTargets`: outbox event family or exact name mapped to a route name, where `false` means the record is gone
  - development-panel content (the `AppDevelopmentBlock` shapes)
  - more fields that the provided source cuts off before showing.
- **`AppNavigationSection`** (`'main' | 'account' | 'admin'`) and **`NAVIGATION_SECTIONS`**: where an entry sits in the chrome, and the order the mobile drawer lists the sections.
- **`AppNavigationEntry`**: a navigation entry.
  - Required: `name` (route name), `label` (i18n key), `icon` (a Vue component, required so a missing icon is a compile error).
  - Optional: `plural`, `order` (spaced by tens; absent sorts last), `section` (absent means `main`), `group` (sub-heading i18n key), `pinned` (also shown as its own button beside the account menu), `badge` and `detail` (accessors returning refs, called once in component setup).
- **`AppTourStep`**: one guided-tour step (`tour`, `id`, `target` matching a `data-tour` attribute, `title`, `body`, `order`).
- **`AppTourDefinition`**: `version` (bumping it re-shows the tour to everyone) and `auto` (opens after first sign-in).
- **`AppDevelopmentBlock`** and **`AppDevelopmentLine`**: content for the Home development panel. A block has `module`, `title`, `docs` and `lines`. A line has `text`, `detail` (accessor), `route`, `routeOf` and `serverOnly`.
- It also imports types for `Slots`/`SlotName`, `TranslationDictionaries`, `LocaleOverridesSource`, `SessionCredential` and `ResponseSchemaRoute`, which the rest of `AppModule` presumably uses. The visible part of the file doesn't show how.

## Relationships
- `src/app/dev/DevelopmentPanel.vue` renders the development-panel block and line shapes.
- `src/i18n/index.ts` is the source of the `TranslationDictionaries` type imported here. `src/modules/locales/store.ts`, `LocaleEntries.vue` and `use-dictionary-aggregation.spec.ts` are listed as related in the graph. The visible part of this file doesn't show how they interact with it.
- `scripts/audit/unused-locale-keys/scan.ts` and `AdminOverviewTab.vue` are graph neighbors. The visible part of this file doesn't show the link.
- `tests/cross-cutting/registry.spec.ts` tests the registry. A comment on `icon` says a missing icon would otherwise surface there.
- `docs/understand/modules.md`, `extension-points.md` and `reading-path.md` document the registry.

## Notes
- Navigation entries have no visibility flag on purpose. Who may see an entry is decided by the target route's `meta.access`, so there is a single answer. `section` and `group` are placement only and never grant or hide anything.
- A tour step whose `target` is not on screen is skipped, and a step naming an unknown tour is never reached.
- Keep `AppModule` small. A field only one module fills, or one nothing reads at runtime, doesn't belong there.
- Unlike the backend registry, there is no `basePath`, because a vue-router record carries its own path.
