---
source: src/kernel/registry.ts
source_sha256: 5dcea83f3fc5ff27d7316424c13d4b58029e9ca2c5893638830caa24f8011638
context_sha256: caeb6cb8c4aeac933af04d9c4a51487278decacddd67f4830f4737fa3fcdd98c
generated_at: 2026-12-14T10:06:14.890023+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/registry.ts

## Purpose

Defines the typed module registry for the frontend. A module is declared as a single `AppModule` object listing everything it contributes to the app: routes, navigation entries, tour steps, audit and event link targets, and development-panel content. The file's docblock says the enabled-module list lives in `src/modules.ts` and this file turns that list into a running application. It also says modules are deliberately not discovered from the filesystem. The explicit list keeps the build statically typed and tree-shakeable, and enabling or disabling a domain is a one-line edit.

## Key elements

- **`AppModule`**: the central interface describing one module.
  - `name` must match the folder name under `src/modules/`.
  - `routes` is a list of vue-router `RouteRecordRaw`, spliced into the localised route tree.
  - Optional contribution fields:
    - `navigation`: entries for the app chrome.
    - `auditTargets`: maps an audit row's `targetType` to the route name of the staff page for that record.
    - `auditFlags`: `metadata.<flag>` names the audit log can filter and badge. Each flag reads the `audit-flag.<flag>` dictionary key.
    - `eventTargets`: maps an outbox event's family (first name segment) or exact name to a staff page route. An exact name wins over its family, and `false` means the record is gone, so there is no link.
  - The file also imports types for slots, translation dictionaries, locale overrides, session credentials and response-schema routes. The visible part of the interface does not show where they are used.
  - The interface docblock says to keep it small: a field only one module fills, or one nothing reads at runtime, does not belong in it.
- **`AppNavigationSection`** (`'main' | 'account' | 'admin'`) and **`NAVIGATION_SECTIONS`**: the placement options for an entry and the order the mobile drawer lists them in.
- **`AppNavigationEntry`**: one navigation contribution.
  - `name`: the route to link to.
  - `label`: an i18n key.
  - `plural`: a vue-i18n pluralization index for the label.
  - `order`: a sort key across all contributors, where absent sorts last.
  - `badge`: an accessor returning a `Ref<number | undefined>`.
  - `section`: defaults to `main`.
  - `group`: an i18n key for a sub-heading.
  - `pinned`: also shows the entry as a bar button beside the account menu.
  - `detail`: an accessor returning a `Ref<string | undefined>` for a pinned entry.
  - `icon`: a required Vue `Component`.
- **`AppTourStep`**: a step in a guided tour. Fields are `tour`, `id`, `target` (the `data-tour` attribute value), `title`, `body` (both i18n keys) and `order`.
- **`AppTourDefinition`**: tour metadata with a `version` and an optional `auto` flag. Bumping `version` shows the tour again to everyone.
- **`AppDevelopmentLine`** and **`AppDevelopmentBlock`**: the content of the Home page's development panel.
  - A block has a `title`, optional `module` and `docs`, and `lines`.
  - A line has `text`, an optional live `detail()`, `route`, `routeOf` and `serverOnly`.

## Relationships

- `src/modules.ts` supplies the list of enabled modules that this file's types describe.
- Consumers named in the neighbor list: `src/app/components/AppNavigation.vue` (navigation), `src/app/dev/DevelopmentPanel.vue` (development blocks), `src/app/router/index.ts` (routes), `src/i18n/index.ts` (dictionaries) and `scripts/audit/unused-locale-keys/scan.ts` (locale keys). The visible part of the file does not show exactly how each uses it.
- `src/modules/locales/store.ts`, `src/modules/locales/views/LocaleEntries.vue`, `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` and `src/modules/observability/components/AdminOverviewTab.vue` are also linked to it in the graph.
- The docs pages `docs/understand/modules.md`, `docs/understand/extension-points.md`, `docs/understand/reading-path.md`, `docs/reference/src-modules.md` and `docs/reference/tests.md` describe it.
- It imports types from `@/kernel/slots`, `@/i18n`, `@/infrastructure/http/response-schema-map`, `@/infrastructure/locale-overrides` and `@/infrastructure/session`.

## Notes

- Navigation entries carry no visibility flag. Who sees an entry is decided by the target route's `meta.access`, so the router and the menu cannot disagree. `section` and `group` are presentation only.
- Tour steps carry no visibility rule either. A step whose `target` is not on screen is skipped when the tour starts.
- `badge` and `detail` are accessors called once inside component setup, after pinia is installed, so they can reach a store.
- `icon` is required so a missing one is a compile error at the declaration.
- Entries in the same `group` should be adjacent by `order`. The heading is drawn above the first of a run, so a stranger between two of them would split the group.
- `order` values are spaced by tens so a new entry can be slotted in without renumbering.
- An audit target type with no enabled module declaring it shows as plain text. An event family with no declaring module links nowhere.
- The registry mirrors the backend registry's field names (`name`, `routes`). It has no `basePath`, because a vue-router record carries its own path.
