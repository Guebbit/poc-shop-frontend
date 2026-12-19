---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/locales/
files: 44
<<<<<<< HEAD
updated: 2026-12-14T15:18:43.877478+00:00
=======
updated: 2026-12-19T06:54:10.345087+00:00
>>>>>>> core
---

# src/modules/locales/

## Purpose

<<<<<<< HEAD
The `locales` module is the translation admin surface. It covers which languages exist and what has been edited into them. It lets translators manage languages, edit per-language entries (app, dotted key, value), import and export dictionaries, and edit entity translations. It is the "author" half of the dynamic translation tier. It declares the `localeOverrides` source that `src/infrastructure/locale-overrides.ts` consumes.

## Key parts

- **Module wiring**
  - `module.ts` is the `AppModule` manifest. It declares routes, the navigation entry, the response-schema loader, bundled locale loaders and the two locale-override API calls.
  - `routes.ts` is the route table, with lazy-loaded views.
  - `index.ts` is the public barrel that siblings import from.
  - `response-schemas.ts` holds the response-envelope rows for `locales` operations, taken from the generated route table.
- **State and API**
  - `store.ts` defines `useLocalesStore` (Pinia). It has two halves: languages (explicit wrappers that fold API answers into the local list) and one language's entries (a paginated CRUD resource built with `useStructureCrudApi`).
- **Dictionary logic**
  - `dictionaries.ts` has pure functions that flatten nested vue-i18n dictionaries into dotted-key rows on import and expand rows back into nested dictionaries on export. It holds the module's only real logic.
- **Composables**
  - `use-dictionary-aggregation.ts` is the dictionary board's read model. It merges stored entries, the API's deployed baseline, this build's bundled baseline and pending keys into per-cell lookups.
  - `use-dictionary-cell-editor.ts` handles per-cell writes. It keeps local drafts and tracks saved-mark and error state.
  - `use-cell-saves.ts` is a per-cell save queue that allows one write in flight per cell. The dictionary board and the entries page share it.
- **Domain layer (`domain/`)**
  - `translation-drafts.ts` turns entity-translation drafts into the merge-patch body. Blank fields become `null`.
  - `enums.ts` re-exports generated API enums, because `.vue` files may not import `@api` directly.
  - `index.ts` is the barrel for this layer. The layer is meant to be pure and lint-guarded against Vue, Pinia and axios.
- **Forms**
  - `schemas.ts` has the Zod schemas for the language and entry forms. Their error messages are thunks, so they follow the active locale.
  - `components/` has three dialogs: `LanguageFormDialog` (create or edit), `EntryFormDialog` (add one entry) and `EntriesImportDialog` (upload or paste JSON). The dialogs emit to their parents and do not write anything themselves.
- **Tests (`tests/`)**
  - Vitest specs sit next to the code they cover: store, dictionaries, schemas, composables, dialogs, route access, leave guards and the entity-translations stale (412) handling.
  - `tests/e2e/` has Cypress specs for accessibility, failure-path actions, roles, visual regression and entity translations.

## How it connects

- **`src/infrastructure/`**: `module.ts` provides the `localeOverrides` source that `src/infrastructure/locale-overrides.ts` reads. `locale-overrides-source.spec.ts` is the only place the real mapping is tested. The module's code also relies on the kernel registry (`AppModule`) and on `orvalMutator` for HTTP, and the specs mock `orvalMutator`.
- **`src/`**: the module registry splices `routes.ts` into the app router. `response-schemas.ts` reads the generated `contracts/rest.generated/routes.ts`, which is built from `openapi.yaml`. This is where the repository-root dependency shows up.
- **`scripts/`, `scripts/e2e/`, `scripts/audit/`**: the e2e specs use shared runners (`sweepA11y`, `sweepVisual`, `actionTable`, the role sweep). The visual specs are run with `npm run test:e2e:visual` and are not part of `npm run complete`.
- **`src/modules/products/`**: the product-specific entity-translations e2e spec lives there. It covers the storefront and the link from the product edit page. The generic `entity-translations-core.cy.ts` here uses a `note` subject.
- **`account`, `cart`, `inventory`**: the evidence shows one link: `store.spec.ts` follows the same transport-mock pattern as the inventory spec. I found no direct code dependency on `account` or `cart` in the material provided.

## Where to start

- `module.ts`: shows what the module declares (routes, nav, schema loader, override source) and how it plugs into the app.
- `dictionaries.ts`, with `tests/dictionaries.spec.ts`: the flat-row to nested-dictionary conversion that import, export and the board all depend on. It is small and easy to read.
=======
The `locales` module is the translation admin surface: screens where translators manage languages, edit individual translation entries, import dictionaries, and edit per-entity translations. It is the "author" side of the app's dynamic translation tier. It depends on no other module and talks only to `/locales/*`.

## Key parts

- **Module wiring** (`module.ts`, `routes.ts`, `response-schemas.ts`, `index.ts`)
  - `module.ts` default-exports the `AppModule` manifest that the kernel registry reads. It declares routes, a navigation entry, response schemas, the module's own i18n dictionaries, and the two API calls that load locale overrides.
  - `routes.ts` is a plain `RouteRecordRaw` array of lazy-loaded views. It covers the locale management screens and the generic entity-translations screen.
  - `response-schemas.ts` holds the response-schema rows used to validate this module's endpoints.
  - `index.ts` is the public barrel that sibling modules import from.
- **State** (`store.ts`): `useLocalesStore` is the Pinia store. One half handles languages (manifest and single-language reads, plus write wrappers). The other half handles one language's paginated entries, built on `useStructureCrudApi` from `@guebbit/vue-toolkit`.
- **Pure logic** (`dictionaries.ts`, `domain/`)
  - `dictionaries.ts` converts between the API's flat dotted-key rows and the nested dictionaries vue-i18n consumes (`flattenDictionary`, `findDuplicateKey`, `expandEntries`).
  - `domain/translation-drafts.ts` builds the merge-patch body for the entity-translations editor. Blank means clear, and a removed tab means delete.
  - `domain/enums.ts` re-exports generated API enums for templates, because `.vue` files cannot import `@api` directly.
  - `schemas.ts` has the Zod form schemas. Their error messages are thunks, so they translate at parse time.
- **Composables** (`composables/`)
  - `use-dictionary-aggregation.ts` merges stored entries, the deployed baseline, the bundled baseline and pending keys into per-cell lookups for the dictionary board.
  - `use-dictionary-cell-editor.ts` handles per-cell drafts, save/clear handlers, and the saved-mark and error state.
  - `use-cell-saves.ts` allows one in-flight write per cell and queues any further save for that cell.
- **Dialogs** (`components/`): `EntryFormDialog`, `LanguageFormDialog` and `EntriesImportDialog`. Each validates input and emits upward, and the parent does the write.
- **Tests** (`tests/`)
  - Vitest specs cover the pure helpers, schemas, store, composables, dialogs, and route access metadata.
  - Further specs cover views: the languages list, entries URL/history/view, the dictionary board, and entity-translations stale/leave-guard behavior.
  - `tests/e2e/` has Cypress specs for accessibility, failure paths, roles, entity translations, and visual regression.

## How it connects

- **`src/infrastructure/`**: `src/infrastructure/locale-overrides.ts` consumes the `localeOverrides` source declared in `module.ts`. `locale-overrides-source.spec.ts` is the only test of the real mapping. The store goes through the HTTP transport (`orvalMutator`), and `response-schemas.ts` feeds the HTTP layer's envelope validation (`src/infrastructure/http/`).
- **`src/modules/account/views/`**: listed as a graph neighbour. The evidence here does not describe the relationship.
- **`scripts/` and the repo root**: these supply the visual-regression and e2e npm scripts, plus the shared Cypress runners (`sweepA11y`, `sweepVisual`, `actionTable`) that the e2e specs use. The `scripts/audit`, `scripts/lighthouse` and `scripts/mutation` links are not described by the evidence here.

## Where to start

- `module.ts`: shows what the module contributes (routes, nav, schemas, overrides) in one place.
- `dictionaries.ts`: the module's core logic, small and pure. `dictionaries.spec.ts` shows its edge cases. After that, `store.ts` for how data is loaded and saved.
>>>>>>> core

## Connected modules
```mermaid
flowchart LR
    m_src_modules_locales["src/modules/locales/"]
<<<<<<< HEAD
    m_scripts["scripts/<br/>71 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_src["src/<br/>22 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_src_modules_locales --- m_scripts
    m_src_modules_locales --- m_scripts_audit
    m_src_modules_locales --- m_scripts_e2e
=======
    m_scripts["scripts/<br/>25 files"]
    m_scripts_audit["scripts/audit/<br/>39 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_scripts_lighthouse["scripts/lighthouse/<br/>13 files"]
    m_scripts_mutation["scripts/mutation/<br/>10 files"]
    m_src["src/<br/>28 files"]
    m_src_infrastructure["src/infrastructure/<br/>13 files"]
    m_src_infrastructure_http["src/infrastructure/http/<br/>19 files"]
    m_src_infrastructure_utils["src/infrastructure/utils/<br/>20 files"]
    m_src_modules_account_views["src/modules/account/views/<br/>14 files"]
    m_src_modules_locales --- m_scripts
    m_src_modules_locales --- m_scripts_audit
    m_src_modules_locales --- m_scripts_e2e
    m_src_modules_locales --- m_scripts_lighthouse
    m_src_modules_locales --- m_scripts_mutation
>>>>>>> core
    m_src_modules_locales --- m_src
    m_src_modules_locales --- m_src_infrastructure
    m_src_modules_locales --- m_src_modules_account
    m_src_modules_locales --- m_src_modules_cart
    m_src_modules_locales --- m_src_modules_inventory
    m_src_modules_locales --- m_src_modules_products
    style m_src_modules_locales stroke-width:3px
```

<<<<<<< HEAD
[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src|src/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_inventory|src/modules/inventory/]] · [[target-repo_src_modules_products|src/modules/products/]]

## Files
- `src/modules/locales/components/EntriesImportDialog.vue` — A dialog that lets a translator import locale entries by uploading or pasting a nested JSON dictionary (the shape of `src/locales/*.json`). It parses and flattens the JSON, previews the row count, and emits the flat rows upward on submit. The dialog writes nothing itself; the parent performs the import.
- `src/modules/locales/components/EntryFormDialog.vue` — A dialog with a schema-validated form for adding one locale entry (app, key, value). It resets its fields each time it opens and emits the validated fields upward through `save`. It does no store access or save error handling of its own. Existing entries never come back through it, because a stored entry's key is immutable and its value edits inline in the table.
- `src/modules/locales/components/LanguageFormDialog.vue` — A single create-or-edit dialog for one language. It runs a schema-validated form through `useStructureFormValidation`. It switches between a create schema and an edit schema depending on whether a `language` prop is passed. It resets its fields on every open and emits the saved fields to the parent. It does not handle save errors itself. Two parents share it, and each supplies its own error state through a slot.
- `src/modules/locales/composables/use-cell-saves.ts` — Provides a per-cell save queue so that only one write per cell is in flight at a time. If a save is requested while one for the same cell is running, it waits and then runs after the first with whatever the cell holds at that point. It is shared by the dictionary board and the entries page, which both save a text field on blur or Enter.
- `src/modules/locales/composables/use-dictionary-aggregation.ts` — A Vue composable that owns the dictionary board's read model. It merges three sources into per-cell lookups: stored entries, the API's deployed baseline, and this build's bundled baseline. A fourth input, "pending" keys added on the page but not yet saved, also feeds the merge. The board and the cell editor read through it instead of touching the sources directly, so each cell has one answer to "what is this cell".
- `src/modules/locales/composables/use-dictionary-cell-editor.ts` — Composable that owns per-cell writes on the locales dictionary board. It keeps a local draft per cell (keyed by `cellId`) so a blur can distinguish "changed" from "clicked through". It also provides the save, clear and enter handlers that call the locales store. For each cell it tracks the transient saved-mark and error state of that cell's last write.
- `src/modules/locales/dictionaries.ts` — Pure, side-effect-free conversions between the two shapes a translation dictionary travels in. The entries API stores flat rows with dotted keys (e.g. `products.list.title`), while vue-i18n consumes nested dictionaries. This file flattens nested dictionaries into rows on import and expands rows back into a nested dictionary on export. It holds the module's only real logic, so it can be unit-tested without a browser.
- `src/modules/locales/domain/enums.ts` — Exposes the runtime enum constants that the locales module's templates branch on. It re-exports them one at a time from the generated API, because a `.vue` file may not import `@api` directly. The enum describes translation provenance. It is stamped onto a save, not read back from one.
- `src/modules/locales/domain/index.ts` — Public entry point (barrel) for the locales module's domain layer. The module doc comment states this layer holds pure rules and is lint-guaranteed to be free of Vue, Pinia, axios and every tier. This file only re-exports from `./translation-drafts`.
- `src/modules/locales/domain/translation-drafts.ts` — Converts the entity-translations editor's in-memory drafts into the merge-patch body sent to the API when saving. It keeps the blank-field and removed-tab rules in one pure function.
- `src/modules/locales/index.ts` — Public barrel for the `locales` module. It lists everything a sibling module may import from `locales`, so consumers use this entry point and not deep paths. Unused exports are allowed on purpose, because a missing export makes the next author copy the logic.
- `src/modules/locales/module.ts` — Module manifest for the `locales` domain (the translation admin surface). It declares the module's routes, navigation entry, response-schema loader, bundled locale loaders and the two API calls used for locale overrides, all through the `AppModule` shape the kernel registry reads. The doc comment says it covers which languages exist and what has been edited into them. It is the "author" half of the dynamic translation tier. Its subdomain is `generic`.
- `src/modules/locales/response-schemas.ts` — Declares the response-envelope schema rows for every API operation attributed to the backend `locales` module. The rows come from a generated route table (`contracts/rest.generated/routes.ts`, built from `openapi.yaml`'s `x-module` stamps), as named in the file's own docblock. They let the HTTP layer validate responses for locales endpoints.
- `src/modules/locales/routes.ts` — Route table for the locales module: a plain array of `RouteRecordRaw` entries, each lazy-loading its view. The module registry splices it into the app router.
- `src/modules/locales/schemas.ts` — Zod validation schemas for the locale admin's two forms (language and entry). Error messages are thunks that call `translate(...)` at parse time, so they follow the active locale. They don't freeze into whichever locale was active when the schema was created. This matters most on the screen where a visitor switches language.
- `src/modules/locales/store.ts` — Pinia store (`useLocalesStore`, id `'locales'`) for the translation admin surface. It has two halves behind one `defineStore` setup function: **languages** (the manifest, or one language, written through explicit wrappers that fold the API's answer into the local list) and **one language's entries** (a toolkit-driven paginated CRUD resource built with `useStructureCrudApi`).
- `src/modules/locales/tests/confirm-once.spec.ts` — A Vitest spec that checks the locale admin lists don't ask twice or delete twice when the user presses a delete button twice before the first confirmation resolves. It covers the two screens that confirm before deleting: the languages list and the entries list for one language.
- `src/modules/locales/tests/dictionaries.spec.ts` — Vitest unit tests for the pure dictionary conversion helpers in `src/modules/locales/dictionaries.ts`. They run against plain fixtures, with no store and no transport. This is where the edge cases live: arrays folding to numeric keys and back, deep nesting, and key collisions.
- `src/modules/locales/tests/e2e/a11y.cy.ts` — Cypress e2e spec that registers the `locales` module's pages with the shared `sweepA11y` runner. The runner visits each route and asserts against axe (accessibility checks). The file only declares what to sweep and holds no assertions of its own.
- `src/modules/locales/tests/e2e/actions.cy.ts` — Cypress e2e spec for the languages (locales) page that covers failure paths. It declares two scenarios, registering a language and deleting one, where the server answers with a fault. It checks that the UI keeps its state, shows an error alert, and lets a retry succeed. It does this by passing the scenarios to the shared `actionTable` runner.
- `src/modules/locales/tests/e2e/entity-translations-core.cy.ts` — Cypress end-to-end tests for the generic translation admin screen, exercised on a `note`, the one translatable subject every tier ships. They check that an edited translation shows up on the note's own page, that a stale translation is flagged, and that a swipe inside a field doesn't change the selected language. The product-specific twin (`src/modules/products/tests/e2e/entity-translations.cy.ts`) covers the storefront and the link from the product edit page.
- `src/modules/locales/tests/e2e/locales.visual.cy.ts` — Cypress visual-regression spec for the `locales` module. It declares the module's screens and their "ready" selectors to the shared `sweepVisual` runner. The runner visits each screen and diffs a screenshot against its stored baseline. It is not part of `npm run complete`. Run it with `npm run test:e2e:visual`. Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image.
- `src/modules/locales/tests/e2e/roles.cy.ts` — Cypress e2e spec that checks who may open the language (locales) pages. It runs a role sweep: each persona visits the listed pages and buttons, and the browser's behavior must match what that persona's own permission rules say. It sits inside the locales module so that deleting the module also deletes its sweep.
- `src/modules/locales/tests/entity-translations-leave-guard.spec.ts` — Vitest spec checking that the `EntityTranslations` screen passes `useLeaveGuard` an `isDirty` ref that tracks the translation drafts. The ref should be clean after load, dirty after an edit, an opened tab or a tab marked for removal, and clean again once values match what the server holds.
- `src/modules/locales/tests/entity-translations-stale.spec.ts` — A Vitest spec for the `EntityTranslations` screen. It checks that a translations save rejected with HTTP 412 (the entity was edited after the screen loaded) shows a stale warning in place and offers a "reload latest" action. Reloading must re-read the rows. It must not resend the save.
- `src/modules/locales/tests/entries-import-dialog.spec.ts` — Vitest unit spec for `EntriesImportDialog.vue`. It checks the dialog's confirmation gate: when a user submits an import, the `import` event is emitted only after the confirmation prompt is accepted. It also checks that invalid input is rejected with an error. The gate lives in the component's own script, not in Vuetify's overlay, so the test stubs `v-dialog` to always render its content.
- `src/modules/locales/tests/form-dialogs.spec.ts` — Vitest component tests for the two locale form dialogs, `EntryFormDialog` and `LanguageFormDialog`, in the case where the parent owns the write. They check that the submit button is disabled while the parent is saving, so a second click or Enter can't send the write twice. They also check that a server refusal naming a field is shown on that field through the dialog's exposed `applyServerErrors`.
- `src/modules/locales/tests/languages-list-actions.spec.ts` — Vitest component spec for the languages board (`LocalesList.vue`). It checks that each row control is rendered exactly when the server's per-language `actions` flag is true. It also checks that activating, deactivating and deleting are separate calls, and that the board handles failed loads and a 412 on edit.
- `src/modules/locales/tests/locale-entries-history.spec.ts` — Vitest spec for the "History" link on a language's entries page (`LocaleEntries.vue`). The link points to the audit log filtered on the language's tag. It should appear only for a caller who may read the audit log.
- `src/modules/locales/tests/locale-entries-url.spec.ts` — A Vitest spec that checks the locale entries screen (`LocaleEntries.vue`) takes its state from the URL. A link that names an app filter, a text filter and a page opens the list with those values, and the first read of entries asks for exactly them.
- `src/modules/locales/tests/locale-entries-view.spec.ts` — Vitest component spec for the `LocaleEntries` view (the locale entries screen). It covers two behaviors: how the screen reacts to a failed read, and how its inline value saves behave. The failed-read cases are an empty-state panel with Retry versus a toast when rows are already shown. The save cases are one write per row at a time, drafts kept only while they differ from the stored value, and no leftover drafts after a delete or a replace import.
- `src/modules/locales/tests/locale-overrides-source.spec.ts` — Vitest spec that checks the real mapping behind the `localeOverrides` source declared by the `locales` module. That source is what `src/infrastructure/locale-overrides.ts` consumes. The spec verifies that the two reads pass the boot timeout on, name the app, and unwrap the dictionary from `messages`. The consumer's own specs register a fake with the same mapping, so this is the only place the real mapping is tested.
- `src/modules/locales/tests/locales-dictionary-view.spec.ts` — Vitest component tests for the `LocalesDictionary` view (the dictionary board). They cover two behaviors. The first is how the board reacts when loading languages fails. The second is how the board interacts with the leave guard (the unsaved-text prompt shown when the user navigates away).
- `src/modules/locales/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` and `meta.can` declarations on every route in the locales module. It reads the module's raw route records and looks routes up by name, so it needs neither a resolved router nor the locale prefix. A route that silently loses `meta.access` would look the same as a public one. For that reason the expected values are written out literally instead of derived. It checks that the declarations exist. A separate router spec proves that enforcement is attached.
- `src/modules/locales/tests/schemas.spec.ts` — Vitest spec for the three Zod schemas in `src/modules/locales/schemas.ts`, which back the locale admin forms. Beyond happy-path parsing, it checks two things: the case rules of the BCP 47 tag pattern, and that every validation message is a thunk, so it resolves in the locale active at parse time and not the one active at import. The second matters because this screen is where the language is switched.
- `src/modules/locales/tests/store.spec.ts` — Vitest unit spec for the locales Pinia store (`useLocalesStore`). It mocks the HTTP transport (`orvalMutator`) with canned responses keyed by `METHOD path` and asserts on which URLs the store requested and how it folded the answers into its state. It follows the same transport-mock pattern as the inventory spec.
- `src/modules/locales/tests/translation-drafts.spec.ts` — Vitest spec for `toUpdateEntityTranslationsBody`. It checks the save body sent by the entity-translations editor. A blank field is sent as `null`, so the stored value is cleared and never dropped from the body.
- `src/modules/locales/tests/use-cell-saves.spec.ts` — Vitest spec for the `useCellSaves` composable. It checks the rule of one write per cell at a time: while a write is in flight, further saves of the same id are not started, and what happens after the write settles. A deferred "held" write stands in for the in-flight request.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` — Vitest spec for the `useDictionaryAggregation` composable. It drives the composable against a faked `useLocalesStore` instead of a mocked transport. `fetchBundledDictionary` uses `import.meta.glob` rather than `orvalMutator`, so faking the store's fetches is the one boundary that avoids mocking two unrelated loaders.
- `src/modules/locales/tests/use-dictionary-cell-editor.spec.ts` — Vitest spec for the `useDictionaryCellEditor` composable, which handles per-cell writes on the dictionary board. The store, dialog, notifications, i18n and blocking-error helper are all mocked at the module boundary. The tests therefore assert which of create, edit or remove a given cell state chooses, and what state it leaves behind. The blur rules get the most coverage: the draft is compared with the stored value, and removal is deliberately unreachable from a blur.
- `src/modules/locales/views/EntityTranslations.vue` — The generic translation screen for any `translatables`-registered entity (a note, a shop product, etc.). It reads and writes `GET`/`PATCH /translations/{entityType}/{id}` and shows one tab per language, with each field's default-language source text read-only beside it. Rows whose source text is out of date are flagged. Entry needs `translations.read` (the route's `meta.can`). Saving needs `translations.update`. The field set comes from the response's own `fields`, which is the registry's declared list for the entity type. It is not inferred from the fetched rows.
- `src/modules/locales/views/LocaleEntries.vue` — Route view for `/locales/:tag`. It shows one language's translation entries as a paginated, searchable table with inline value editing. It also supports adding entries and importing them. Every successful write refreshes the running app's own dictionary for that language, so an admin sees their edit without reloading.
- `src/modules/locales/views/LocalesDictionary.vue` — Route view (component name `LocalesDictionaryPage`) that shows the dictionary board. Every key is a row and every language is a column, with one editable cell for each pair. The view itself owns only filtering, client-side pagination, the "add key" flow and the create-language dialog. Reading the data and writing cells are delegated to two composables.
- `src/modules/locales/views/LocalesList.vue` — Route view for the languages board: a thin CRUD screen over the merged language manifest. It lists `Language` rows from both tiers (static and dynamic), writes through the locales store's language actions, and opens the shared create/edit dialog. The component is named `LocalesListPage` through a separate plain `<script>` block, so devtools and `<KeepAlive>` get a stable name.
=======
[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_scripts_lighthouse|scripts/lighthouse/]] · [[target-repo_scripts_mutation|scripts/mutation/]] · [[target-repo_src|src/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_infrastructure_http|src/infrastructure/http/]] · [[target-repo_src_infrastructure_utils|src/infrastructure/utils/]] · [[target-repo_src_modules_account_views|src/modules/account/views/]]

## Files
- `src/modules/locales/components/EntriesImportDialog.vue` — A dialog for importing translation entries from a nested JSON dictionary (the same shape as `src/locales/*.json`). The user pastes JSON or picks a file, chooses a destination app and a merge/replace mode, and sees a live preview of the parsed row count. On confirmed submit, the dialog emits flattened rows to the parent. It never writes anything itself.
- `src/modules/locales/components/EntryFormDialog.vue` — A dialog for adding a single locale entry (app, key, value). It holds a schema-validated form, resets its fields each time it opens, and emits the validated fields upward via `save`. It does no store access for saving and no error handling of its own. Only adding is supported: a stored entry's key is immutable and its value is edited inline in the table, so existing rows never come back through this dialog.
- `src/modules/locales/components/LanguageFormDialog.vue` — A single create-or-edit dialog for one language. When a `language` prop is passed it edits that language; otherwise it creates one. The form is schema-validated and emits the saved fields upward. It does no error handling of its own, and the parent owns the open state and the actual save.
- `src/modules/locales/composables/use-cell-saves.ts` — A Vue composable that serializes saves per cell: only one write per cell id is in flight at a time. A save requested while one is running is queued and re-run afterwards, reading the cell's current content then. It is shared by the dictionary board and the entries page, which both save a text field on blur or Enter.
- `src/modules/locales/composables/use-dictionary-aggregation.ts` — Vue composable that owns the dictionary board's read model. It merges four sources (stored entries, the API's deployed baseline, this build's bundled baseline, and page-local pending keys) into per-cell lookups. The board and the cell editor read through it instead of touching the sources, so "what is this cell" has one answer.
- `src/modules/locales/composables/use-dictionary-cell-editor.ts` — Composable that owns per-cell writes on the locales dictionary board. It keeps a local draft per cell (so a blur can tell "changed" from "clicked through"), provides the save/clear/enter handlers that call the locales store, and tracks the transient saved-mark and inline error state each cell shows for its own last write.
- `src/modules/locales/dictionaries.ts` — Pure, side-effect-free conversions between the two shapes a translation dictionary travels in. The API stores flat rows with dotted keys (e.g. `products.list.title`), while vue-i18n consumes nested dictionaries. This file converts in both directions and holds the only real logic in the locales module, so it can be unit-tested without a browser.
- `src/modules/locales/domain/enums.ts` — Exposes the runtime enum constants that the locales module's templates branch on. It re-exports them one at a time from the generated API, because a `.vue` file cannot import `@api` directly. The enum describes translation provenance: it is stamped onto a save, not read back from one.
- `src/modules/locales/domain/index.ts` — Barrel file for the locales module's domain layer. It re-exports the layer's public API from `./translation-drafts`. Its module doc states the layer holds pure rules, lint-guaranteed free of Vue, Pinia, axios and every tier.
- `src/modules/locales/domain/translation-drafts.ts` — Converts the entity-translations editor's in-memory drafts into the merge-patch body sent to the API when saving. It keeps the "blank means clear" and "removed tab means delete" rules in one place.
- `src/modules/locales/index.ts` — Public barrel for the `locales` module. It lists everything a sibling module may import from `locales`, so other modules depend on this entry point and not on its internal files. Unused exports are allowed on purpose, because a missing export would push the next author to copy the logic.
- `src/modules/locales/module.ts` — Module manifest for the `locales` domain (the translation admin surface). It default-exports an `AppModule` object that the kernel registry reads. The object declares the module's routes, navigation entry, response schemas, its own i18n dictionaries, and the two API calls used to load locale overrides. The module is the "author" side of the dynamic translation tier: it provides the screens where translators edit languages and messages. It depends on no other module and talks only to `/locales/*`.
- `src/modules/locales/response-schemas.ts` — Declares the response-schema rows for the `locales` backend module. These rows are every operation that the generated route table (built from `openapi.yaml`'s `x-module` stamps) attributes to `locales`. They let the HTTP layer validate response envelopes for this module's endpoints.
- `src/modules/locales/routes.ts` — Route table for the locales module: a plain array of `RouteRecordRaw` entries, each lazy-loading its view. The module registry splices it into the app router. It covers locale management screens and the generic entity-translations screen.
- `src/modules/locales/schemas.ts` — Zod validation schemas for the locale admin's forms (language form and entry form). Error messages are thunks (`error: () => translate(...)`), so they are translated at parse time instead of being fixed to the locale active when the schema was created. This matters on this screen because visitors change the app language here.
- `src/modules/locales/store.ts` — Defines `useLocalesStore`, the Pinia store behind the translation admin surface. It has two halves in one `defineStore` setup function. The first is languages: the manifest and single-language reads, plus explicit write wrappers that fold each API answer into the local list. The second is one language's entries, a paginated CRUD resource built on `useStructureCrudApi` from `@guebbit/vue-toolkit`.
- `src/modules/locales/tests/confirm-once.spec.ts` — A Vitest spec verifying that the locale admin delete buttons guard against double presses. When a delete button is clicked twice before the first confirmation resolves, the confirmation dialog must be shown only once and the deletion must run only once. It covers both the languages list and the entries list.
- `src/modules/locales/tests/dictionaries.spec.ts` — Vitest unit tests for the pure conversion helpers in `src/modules/locales/dictionaries.ts`: `flattenDictionary`, `findDuplicateKey`, and `expandEntries`. They run directly against plain fixtures, with no store or transport. This is where the edge cases of the module's logic are covered.
- `src/modules/locales/tests/e2e/a11y.cy.ts` — Cypress e2e spec that declares the locales module's accessibility sweep. It lists the module's routes (and one dialog state) and hands them to the shared `sweepA11y` runner, which visits each and asserts against axe. The file contains no assertions itself.
- `src/modules/locales/tests/e2e/actions.cy.ts` — Cypress e2e spec covering the failure paths of the languages (locales) page. It feeds two scenarios into the shared `actionTable` runner. In each, a server fault on the request must leave the UI in place (form or row), show an error alert, and let a retry succeed.
- `src/modules/locales/tests/e2e/entity-translations-core.cy.ts` — Cypress end-to-end test suite for the generic entity-translation admin screen, exercised on a `note` (the one translatable subject available in every tier). It checks that an editor's translation change appears on the note's own page, that a stale translation is flagged, and that swiping inside a field on a touch screen does not switch the language tab.
- `src/modules/locales/tests/e2e/locales.visual.cy.ts` — Declares the locales module's visual-regression screens for the shared `sweepVisual` runner, which visits each screen and diffs a screenshot against its stored baseline. It is not part of `npm run complete`. Run it with `npm run test:e2e:visual`. Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image.
- `src/modules/locales/tests/e2e/roles.cy.ts` — Cypress e2e spec that checks who may open the language (locales) pages. For each persona, the browser's behavior must agree with that persona's own permission rules. It is co-located with the locales module so deleting the module also deletes its sweep. This file holds only the case list. The sweep logic lives in the helper.
- `src/modules/locales/tests/entity-translations-leave-guard.spec.ts` — A Vitest spec checking that the `isDirty` ref the translations screen (`EntityTranslations.vue`) passes to `useLeaveGuard` follows the draft state. It should read clean after load, dirty after a field edit, an added tab, or a saved tab marked for removal, and clean again once values match what the server holds.
- `src/modules/locales/tests/entity-translations-stale.spec.ts` — A Vitest spec that checks how the `EntityTranslations` screen handles a stale save. When a translations save is answered with HTTP 412 (the entity was edited after the screen loaded), the screen should say so in place and offer a "reload latest" action. Reloading must re-read the rows instead of resending the save.
- `src/modules/locales/tests/entries-import-dialog.spec.ts` — Vitest spec for `EntriesImportDialog.vue`. It checks the dialog's confirmation gate: a form submit must not emit `import` until the user accepts a confirmation prompt, and invalid input must show an error instead of emitting. The gate lives in the component's own script, so Vuetify's `v-dialog` is stubbed to render its content regardless of open state.
- `src/modules/locales/tests/form-dialogs.spec.ts` — Unit tests for the two locale form dialogs, `EntryFormDialog` and `LanguageFormDialog`, in cases where the parent component owns the write. They check that the submit button is disabled while the parent is saving, so a second click or Enter can't send the write twice. They also check that a server refusal naming a field is shown on that field through the dialog's exposed `applyServerErrors`.
- `src/modules/locales/tests/languages-list-actions.spec.ts` — Vitest component spec for the languages board (`LocalesList.vue`). It verifies that each row control is rendered exactly when the server's `actions` flag for it is true, that activate/deactivate is a separate call from delete, and that load-failure and edit-conflict states behave as expected.
- `src/modules/locales/tests/locale-entries-history.spec.ts` — Unit test for the "History" link on a language's entries page (`LocaleEntries.vue`). The link points to the audit log filtered on that language's tag, and it should appear only for a caller who holds the `read:AuditLog` ability.
- `src/modules/locales/tests/locale-entries-url.spec.ts` — A Vitest unit test that checks the locale entries screen (`LocaleEntries.vue`) reads its filter and page state from the URL. A link that names an app, a text filter and a page should open the list there, and the first data read should request exactly those values.
- `src/modules/locales/tests/locale-entries-view.spec.ts` — Vitest component spec for the `LocaleEntries` screen. It covers two areas: how the screen behaves when a read fails (a load-failed panel with Retry versus "no entries yet", and keeping existing rows when a later read fails), and the inline value saves (one write per row at a time, drafts kept only while they differ from the stored value, and no leftover drafts after a delete or a replace import).
- `src/modules/locales/tests/locale-overrides-source.spec.ts` — Vitest spec that verifies the `localeOverrides` source declared by the `locales` module. This is the real mapping that `src/infrastructure/locale-overrides.ts` consumes. It checks that the two reads forward the boot timeout, name the app, and unwrap the dictionary from `messages`. The consumer's own specs use a fake with the same mapping, so this file is the only place the real mapping is tested.
- `src/modules/locales/tests/locales-dictionary-view.spec.ts` — Vitest component tests for the `LocalesDictionary` board. They cover two behaviors: the failed-load state (the board reports the failure and offers Retry, rather than saying "no language is registered") and the leave guard (unsaved-text tracking and commit-on-leave).
- `src/modules/locales/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` and `meta.can` permission declarations on every route in the locales module. It reads the module's raw route records directly, so it needs neither the locale prefix, a resolved router, nor the rest of the app. A route that silently loses `meta.access` would look the same as a public one, so the expected values are written out explicitly instead of derived. The router spec proves enforcement is *attached*. This spec proves the declarations are *there*.
- `src/modules/locales/tests/schemas.spec.ts` — Vitest spec for the three Zod schemas in `src/modules/locales/schemas.ts`, which back the locale admin screen. Beyond happy-path parsing, it pins down two things: the BCP 47 tag pattern's case rules, and that every validation message is a thunk, so it resolves in the locale active at parse time rather than at import time. The second matters because this is the screen where the language changes.
- `src/modules/locales/tests/store.spec.ts` — Vitest unit tests for the locales Pinia store (`useLocalesStore`). They mock the HTTP transport (`orvalMutator`) with canned responses keyed by `METHOD path`, then assert on the store's state and on which requests were made. This is the same transport-mock pattern as the inventory spec.
- `src/modules/locales/tests/translation-drafts.spec.ts` — Vitest spec for `toUpdateEntityTranslationsBody`, which builds the save body for the entity-translations editor. It pins down the rule that a blank field clears the stored value (sent as `null`) rather than being dropped from the body.
- `src/modules/locales/tests/use-cell-saves.spec.ts` — Vitest spec for the `useCellSaves` composable. It checks the "one write per cell at a time" rule. A held `write` stands in for a request in flight. The tests assert what a second save for the same id does while that write is pending and after it settles.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` — Vitest unit spec for the `useDictionaryAggregation` composable. It fakes `useLocalesStore` directly instead of mocking a transport. The file's header explains why. `fetchBundledDictionary` goes through `import.meta.glob`, not `orvalMutator`, so faking the store's fetches is the one boundary that avoids mocking two unrelated loaders.
- `src/modules/locales/tests/use-dictionary-cell-editor.spec.ts` — Vitest spec for the `useDictionaryCellEditor` composable, which handles per-cell writes on the dictionary board. The store, dialog, notifications, i18n and blocking-error helper are all mocked at the module boundary. The tests assert which of create, edit or remove a given cell state chooses, and what state it leaves behind. The blur rules get the most coverage.
- `src/modules/locales/views/EntityTranslations.vue` — The generic translation screen for any `translatables`-registered entity (e.g. a note or a shop product). It reads and writes `/translations/{entityType}/{id}`, showing one tab per language (excluding the default). Each tab edits the entity's translated fields, with the entity's own default-language text shown read-only beside them, and out-of-date rows are flagged. Entry requires `translations.read` (the route's `meta.can`). Saving requires `translations.update`.
- `src/modules/locales/views/LocaleEntries.vue` — Route view for `/locales/:tag`. It shows one language's translation entries as a paginated, searchable table with inline value editing. It also adds and imports entries through dialogs. After each successful write it refreshes the running app's own dictionary for that language (`refreshRunningLocale`), so an admin sees their edit take effect without a reload.
- `src/modules/locales/views/LocalesDictionary.vue` — Route view (component name `LocalesDictionaryPage`) that renders the dictionary board. Every translation key runs down the side, every language across the top, with one editable cell per pair. It owns only filtering, client-side paging and the "add key" flow. The three-source read model and per-cell writes are delegated to composables.
- `src/modules/locales/views/LocalesList.vue` — Route view for the languages board: a CRUD screen over the merged language manifest. It lists `Language` rows from both tiers, writes through the locales store's language wrappers, and opens the shared create/edit dialog. `static`-only languages (deployed files with no dynamic record) are shown with their facts but no action buttons. `active` never hides a row here; it only controls whether visitors can select the language.
>>>>>>> core

---
[[target-repo_INDEX|← target-repo index]]
