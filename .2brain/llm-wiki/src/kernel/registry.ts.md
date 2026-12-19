---
source: src/kernel/registry.ts
source_sha256: 5dcea83f3fc5ff27d7316424c13d4b58029e9ca2c5893638830caa24f8011638
<<<<<<< HEAD
context_sha256: caeb6cb8c4aeac933af04d9c4a51487278decacddd67f4830f4737fa3fcdd98c
generated_at: 2026-12-14T10:06:14.890023+00:00
=======
context_sha256: c158e4859b9bf0776634561c484599f3333674111e0286a0f5018a2310210df6
generated_at: 2026-12-19T06:10:42.353393+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/kernel/registry.ts

## Purpose
<<<<<<< HEAD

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
=======
Defines the typed contract for a frontend module (`AppModule`) and the supporting types a module uses to declare what it contributes to the app. The module's own docblock says it turns the list of enabled modules (`src/modules.ts`, generated from the folders) into a running application. It mirrors the backend registry's idea and field names (`name`, `routes`), but uses vue-router records. Modules are listed explicitly rather than discovered from the filesystem, which keeps the list statically typed and tree-shakeable. Enabling or disabling a module is a one-line edit.

## Key elements
- **`AppModule`**: the manifest each module declares.
  - `name`: must match the folder name under `src/modules/`.
  - `routes`: `RouteRecordRaw[]`, spliced into the localised route tree.
  - `navigation?`: `AppNavigationEntry[]`.
  - `auditTargets?`: maps a `targetType` to the route name of the staff page for that record.
  - `auditFlags?`: the audit-log `metadata` flags the module raises. Each flag reads `audit-flag.<flag>` in the dictionary.
  - `eventTargets?`: maps an event name or event family to a staff page route. An exact name set to `false` means the record is gone.
  - Further fields follow, including development-panel blocks. The visible content cuts off partway through the interface.
- **`AppNavigationSection`** (`'main' | 'account' | 'admin'`) and **`NAVIGATION_SECTIONS`**: where an entry sits in the chrome, and the order the mobile drawer lists the sections.
- **`AppNavigationEntry`**: a navigation contribution.
  - Fields: `name` (route name), `label` (i18n key), `plural`, `order`, `section`, `group`, `pinned`, and a required `icon` (a Vue `Component`).
  - `badge?` and `detail?` are accessors returning refs, called once in the shell's setup.
  - It has no visibility flag. Access comes from the target route's `meta.access`.
- **`AppTourStep`**: one guided-tour step (`tour`, `id`, `target` for the `data-tour` attribute, `title`, `body`, `order`). A step whose target is not on screen is skipped.
- **`AppTourDefinition`**: `version` (bumping it re-shows the tour) and `auto` (opens after first sign-in).
- **`AppDevelopmentBlock`** and **`AppDevelopmentLine`**: the content of the development panel on Home. A line can carry a live `detail()` accessor, a `route`, a `routeOf` owner module, or `serverOnly`.

## Relationships
- The file imports types only. It takes `RouteRecordRaw` from vue-router and `Component`/`Ref` from Vue. It also imports `ResponseSchemaRoute`, `LocaleOverridesSource` and `SessionCredential` from `@/infrastructure/*`, `TranslationDictionaries` from `@/i18n`, and `SlotName`/`Slots` from `@/kernel/slots`.
- **`src/i18n/index.ts`** and **`src/modules/locales/*`** (`store.ts`, `LocaleEntries.vue`, and the `use-dictionary-aggregation` spec) are neighbors. The visible part of the file shows `TranslationDictionaries` and `LocaleOverridesSource` being imported, which fits module-contributed dictionaries. The part that declares them is not visible.
- **`src/app/dev/DevelopmentPanel.vue`** renders the development blocks and lines. A line whose `routeOf` module is not enabled is not drawn.
- **`src/modules/observability/components/AdminOverviewTab.vue`** is a neighbor. The visible content does not show how the two interact.
- **`scripts/audit/unused-locale-keys/scan.ts`** is a neighbor. The visible content does not show how it uses the registry.
- **`tests/cross-cutting/registry.spec.ts`** tests the registry. The `icon` docs name it as where a missing icon would otherwise surface.

## Notes
- Navigation `section`, `group` and `pinned` are placement only. Permission lives on the route.
- Entries sharing a `group` should be adjacent by `order`, or the group heading splits in two.
- `order` is spaced by tens so new entries can be slotted in. An absent `order` sorts last.
- The interface is meant to stay small. A field that only one module fills, or that nothing reads at runtime, does not belong in `AppModule`.
>>>>>>> core
