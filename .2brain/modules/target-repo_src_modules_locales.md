---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/locales/
files: 44
updated: 2026-12-19T12:39:28.073148+00:00
---

# src/modules/locales/

## Purpose

The `locales` module is the translation admin surface. It lets translators manage languages, edit a language's entries (flat rows keyed by app and dotted key), use a dictionary board that merges several sources into one grid, and edit entity translations. It also supplies the source that feeds runtime locale overrides. It is a self-contained module: its manifest, routes, store, schemas and tests all live in this directory.

## Key parts

- **Module wiring** (`module.ts`, `index.ts`, `routes.ts`, `response-schemas.ts`)
  - `module.ts` is the manifest, typed `satisfies AppModule`. It declares routes, a navigation entry, response schemas and locale loaders for the kernel registry.
  - `routes.ts` is a plain `RouteRecordRaw` array whose views load lazily.
  - `response-schemas.ts` builds response-envelope schema rows from the generated route table, for contract validation.
  - `index.ts` is the barrel of what sibling modules may import.
- **State** (`store.ts`): the `useLocalesStore` Pinia store. One half handles languages through explicit wrappers that fold API answers into the local list. The other half handles one language's entries as a paginated CRUD resource built with `useStructureCrudApi`.
- **Dictionary logic** (`dictionaries.ts`): pure helpers that flatten nested vue-i18n dictionaries into dotted-key rows on import. They also expand rows back into a nested dictionary on export.
- **Composables** (`composables/`)
  - `use-dictionary-aggregation.ts` merges stored entries, the API's deployed baseline, the bundled baseline and pending keys into per-cell lookups.
  - `use-dictionary-cell-editor.ts` owns per-cell drafts and the save, clear and enter handlers.
  - `use-cell-saves.ts` is a per-cell save queue that allows one write in flight per cell. The dictionary board and the entries page both use it.
- **Dialogs** (`components/`)
  - `LanguageFormDialog.vue` handles create and edit.
  - `EntryFormDialog.vue` adds one entry.
  - `EntriesImportDialog.vue` imports a nested JSON dictionary.
  - The dialogs emit validated data upward. The parent does the write and handles errors.
- **Forms and domain** (`schemas.ts`, `domain/`)
  - `schemas.ts` holds the Zod schemas, whose messages are thunks resolved at parse time so they follow the active locale.
  - `domain/translation-drafts.ts` is a pure function that turns entity-translation drafts into the merge-patch body. Blank fields are sent as `null`.
  - `domain/enums.ts` re-exports generated API enums, because `.vue` files may not import `@api` directly.
- **Tests** (`tests/`)
  - Vitest specs cover the store, dictionaries, schemas, composables, route access, dialogs and views.
  - `tests/e2e/` holds Cypress specs for accessibility, failure actions, roles, visual regression and entity translations.
  - `locale-overrides-source.spec.ts` is the only place the real `localeOverrides` source mapping is tested.

## How it connects

- **`src/infrastructure/`**: `src/infrastructure/locale-overrides.ts` consumes the `localeOverrides` source that this module declares. The module's `module.ts` is read by the kernel registry, which splices in its routes and schemas.
- **Generated API (`@api`)**: the store reads and writes through the generated API, and the `.vue` files reach its enums only through `domain/enums.ts`.
- **`scripts/` (including `scripts/audit/` and `scripts/e2e/`)**: the e2e specs use the shared `sweepA11y`, `sweepVisual` and `actionTable` runners, and the role sweep. The response schemas come from the generated route table, which is built from `openapi.yaml`.
- **`src/modules/products/`**: a product-specific twin of the entity-translations e2e spec lives there. It covers the storefront and the link from the product edit page.
- **`account`, `cart`, `inventory`**: the evidence shows no functional dependency. The only visible link is that `store.spec.ts` follows the mocking pattern of the inventory spec.

## Where to start

- `module.ts`: shows what the module exposes (routes, navigation, schemas, loaders) in one place.
- `store.ts`, then `dictionaries.ts`: the store is the data layer every screen goes through. The dictionary helpers hold the module's one piece of real logic, the flat-to-nested conversion.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_locales["src/modules/locales/"]
    m_scripts["scripts/<br/>79 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_scripts_e2e["scripts/e2e/<br/>35 files"]
    m_src["src/<br/>22 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_src_modules_locales --- m_scripts
    m_src_modules_locales --- m_scripts_audit
    m_src_modules_locales --- m_scripts_e2e
    m_src_modules_locales --- m_src
    m_src_modules_locales --- m_src_infrastructure
    m_src_modules_locales --- m_src_modules_account
    m_src_modules_locales --- m_src_modules_cart
    m_src_modules_locales --- m_src_modules_inventory
    m_src_modules_locales --- m_src_modules_products
    style m_src_modules_locales stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src|src/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_inventory|src/modules/inventory/]] · [[target-repo_src_modules_products|src/modules/products/]]

## Files
- `src/modules/locales/components/EntriesImportDialog.vue` — A dialog that lets a translator import locale entries by uploading or pasting a nested JSON dictionary (the shape of `src/locales/*.json`). It parses and flattens the JSON, previews the row count, and emits the flat rows upward on submit. The dialog writes nothing itself; the parent performs the import.
- `src/modules/locales/components/EntryFormDialog.vue` — A dialog with a schema-validated form for adding one locale entry (app, key, value). It resets its fields each time it opens and emits the validated fields upward through `save`. It does no store access or save error handling of its own. Existing entries never come back through it, because a stored entry's key is immutable and its value edits inline in the table.
- `src/modules/locales/components/LanguageFormDialog.vue` — A single create-or-edit dialog for one language. It runs a schema-validated form through `useStructureFormValidation`. It switches between a create schema and an edit schema depending on whether a `language` prop is passed. It resets its fields on every open and emits the saved fields to the parent. It does not handle save errors itself. Two parents share it, and each supplies its own error state through a slot.
- `src/modules/locales/composables/use-cell-saves.ts` — Provides a per-cell save queue so that only one write per cell is in flight at a time. If a save is requested while one for the same cell is running, it waits and then runs after the first with whatever the cell holds at that point. It is shared by the dictionary board and the entries page, which both save a text field on blur or Enter.
- `src/modules/locales/composables/use-dictionary-aggregation.ts` — A Vue composable that owns the dictionary board's read model. It merges four sources into per-cell lookups: stored entries, the API's deployed baseline, this build's bundled baseline, and page-local pending keys. The board and the cell editor read through it instead of touching the sources directly, so "what is this cell" has one answer.
- `src/modules/locales/composables/use-dictionary-cell-editor.ts` — Composable that owns per-cell writes on the locales dictionary board. It keeps a local draft per cell (keyed by `cellId`) so a blur can distinguish "changed" from "clicked through". It also provides the save, clear and enter handlers that call the locales store. For each cell it tracks the transient saved-mark and error state of that cell's last write.
- `src/modules/locales/dictionaries.ts` — Pure, side-effect-free conversions between the two shapes a translation dictionary travels in. The entries API stores flat rows with dotted keys (e.g. `products.list.title`), while vue-i18n consumes nested dictionaries. This file flattens nested dictionaries into rows on import and expands rows back into a nested dictionary on export. It holds the module's only real logic, so it can be unit-tested without a browser.
- `src/modules/locales/domain/enums.ts` — Exposes the runtime enum constants that the locales module's templates branch on. It re-exports them one at a time from the generated API, because a `.vue` file may not import `@api` directly. The enum describes translation provenance. It is stamped onto a save, not read back from one.
- `src/modules/locales/domain/index.ts` — Public entry point (barrel) for the locales module's domain layer. The module doc comment states this layer holds pure rules and is lint-guaranteed to be free of Vue, Pinia, axios and every tier. This file only re-exports from `./translation-drafts`.
- `src/modules/locales/domain/translation-drafts.ts` — Converts the entity-translations editor's in-memory drafts into the merge-patch body sent to the API when saving. It keeps the blank-field and removed-tab rules in one pure function.
- `src/modules/locales/index.ts` — Public barrel for the `locales` module. It lists everything a sibling module may import from `locales`, so consumers use this entry point and not deep paths. Unused exports are allowed on purpose, because a missing export makes the next author copy the logic.
- `src/modules/locales/module.ts` — Module manifest for the `locales` domain (the translation admin surface). It default-exports an object typed `satisfies AppModule`, which the kernel registry reads to learn this module's routes, navigation entry, response schemas and locale loaders. It is the author side of the dynamic translation tier: the screens a translator uses to manage languages and edit their texts.
- `src/modules/locales/response-schemas.ts` — Declares the response-envelope schema rows for every API operation attributed to the backend `locales` module. The rows are derived from the generated route table (built from `openapi.yaml`'s `x-module` stamps). The schemas are used for contract validation of responses.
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
- `src/modules/locales/tests/entity-translations-leave-guard.spec.ts` — Vitest spec that checks the `isDirty` ref the `EntityTranslations` screen passes to `useLeaveGuard`. It should be clean after load, dirty after an edit, an opened tab, or a tab marked for removal, and clean again when values return to what the server holds.
- `src/modules/locales/tests/entity-translations-stale.spec.ts` — A Vitest spec covering the stale-save path of the `EntityTranslations` screen. When saving translations gets a 412 response (the entity was edited after the screen loaded), the screen should show a warning in place and offer a "reload latest" action. That action must re-read the rows from the store. It must not resend the save.
- `src/modules/locales/tests/entries-import-dialog.spec.ts` — Vitest unit spec for `EntriesImportDialog.vue`. It checks the dialog's confirmation gate: when a user submits an import, the `import` event is emitted only after the confirmation prompt is accepted. It also checks that invalid input is rejected with an error. The gate lives in the component's own script, not in Vuetify's overlay, so the test stubs `v-dialog` to always render its content.
- `src/modules/locales/tests/form-dialogs.spec.ts` — Vitest component tests for the two locale form dialogs, `EntryFormDialog` and `LanguageFormDialog`, in the case where the parent owns the write. They check that the submit button is disabled while the parent is saving, so a second click or Enter can't send the write twice. They also check that a server refusal naming a field is shown on that field through the dialog's exposed `applyServerErrors`.
- `src/modules/locales/tests/languages-list-actions.spec.ts` — Vitest component spec for the languages board (`LocalesList.vue`). It checks that each row control is rendered exactly when the server's per-language `actions` flag is true. It also checks that activating, deactivating and deleting are separate calls, and that the board handles failed loads and a 412 on edit.
- `src/modules/locales/tests/locale-entries-history.spec.ts` — Vitest spec for the "History" link on a language's entries page (`LocaleEntries.vue`). The link points to the audit log filtered on the language's tag. It should appear only for a caller who may read the audit log.
- `src/modules/locales/tests/locale-entries-url.spec.ts` — A Vitest spec that checks the locale entries screen (`LocaleEntries.vue`) takes its state from the URL. A link that names an app filter, a text filter and a page opens the list with those values, and the first read of entries asks for exactly them.
- `src/modules/locales/tests/locale-entries-view.spec.ts` — Vitest spec for the `LocaleEntries` view, the locale entries screen. It covers two areas. The first is how the screen behaves when a read fails. The second is its inline value saves: one write per row at a time, drafts kept only while they differ from the stored value, and no leftover drafts after a delete or a replace import.
- `src/modules/locales/tests/locale-overrides-source.spec.ts` — Vitest spec that checks the real mapping behind the `localeOverrides` source declared by the `locales` module. That source is what `src/infrastructure/locale-overrides.ts` consumes. The spec verifies that the two reads pass the boot timeout on, name the app, and unwrap the dictionary from `messages`. The consumer's own specs register a fake with the same mapping, so this is the only place the real mapping is tested.
- `src/modules/locales/tests/locales-dictionary-view.spec.ts` — Vitest component tests for the `LocalesDictionary` view (the dictionary board). They cover two behaviors. The first is how the board reacts when loading languages fails. The second is how the board interacts with the leave guard (the unsaved-text prompt shown when the user navigates away).
- `src/modules/locales/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` and `meta.can` declarations on every route in the locales module. It reads the module's raw route records and looks routes up by name, so it needs neither a resolved router nor the locale prefix. A route that silently loses `meta.access` would look the same as a public one. For that reason the expected values are written out literally instead of derived. It checks that the declarations exist. A separate router spec proves that enforcement is attached.
- `src/modules/locales/tests/schemas.spec.ts` — Vitest spec for the three Zod schemas in `src/modules/locales/schemas.ts`, which back the locale admin forms. Beyond happy-path parsing, it checks two things: the case rules of the BCP 47 tag pattern, and that every validation message is a thunk, so it resolves in the locale active at parse time and not the one active at import. The second matters because this screen is where the language is switched.
- `src/modules/locales/tests/store.spec.ts` — Vitest unit tests for `useLocalesStore`, the locales store imported from `../store.ts`. They mock the HTTP transport (`orvalMutator`) and assert on the `METHOD path` calls the store makes. The mock returns canned responses keyed by `METHOD path`, the same pattern as the inventory spec. The tests pin two behaviours:
- `src/modules/locales/tests/translation-drafts.spec.ts` — Vitest spec for `toUpdateEntityTranslationsBody`. It checks the save body sent by the entity-translations editor. A blank field is sent as `null`, so the stored value is cleared and never dropped from the body.
- `src/modules/locales/tests/use-cell-saves.spec.ts` — Vitest spec for the `useCellSaves` composable. It checks the "one write per cell at a time" rule: a held `write` stands in for an in-flight request, and the tests assert what a second `save` for the same id does while that request is pending and after it settles.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` — Vitest unit tests for the `useDictionaryAggregation` composable. Instead of mocking a transport, the tests fake `useLocalesStore` directly. The reason is that `fetchBundledDictionary` goes through `import.meta.glob`, not `orvalMutator`, so faking the store's fetches avoids mocking two unrelated loaders.
- `src/modules/locales/tests/use-dictionary-cell-editor.spec.ts` — Vitest spec for the `useDictionaryCellEditor` composable, which handles per-cell writes on the locales dictionary board. The store, dialog, notifications, i18n and blocking-error helper are faked at the module boundary. The tests therefore check which of create, edit or remove a given cell state chooses, and what state it leaves behind. The blur rules get the most coverage.
- `src/modules/locales/views/EntityTranslations.vue` — The generic translation screen for any `translatables`-registered entity (a note, a shop product, etc.). It reads and writes `GET`/`PATCH /translations/{entityType}/{id}` and shows one tab per language, with each field's default-language source text read-only beside it. Rows whose source text is out of date are flagged. Entry needs `translations.read` (the route's `meta.can`). Saving needs `translations.update`. The field set comes from the response's own `fields`, which is the registry's declared list for the entity type. It is not inferred from the fetched rows.
- `src/modules/locales/views/LocaleEntries.vue` — Route view for `/locales/:tag`. It shows one language's translation entries as a paginated, searchable table with inline editing. It also lets the user add and import entries. After each successful write it refreshes the running app's own dictionary for that language, so an edit shows up without a reload.
- `src/modules/locales/views/LocalesDictionary.vue` — Route view (component name `LocalesDictionaryPage`) that shows the dictionary board. Every key is a row and every language is a column, with one editable cell for each pair. The view itself owns only filtering, client-side pagination, the "add key" flow and the create-language dialog. Reading the data and writing cells are delegated to two composables.
- `src/modules/locales/views/LocalesList.vue` — Route view for the languages board: a thin CRUD screen over the merged language manifest. It lists `Language` rows from both tiers (static and dynamic), writes through the locales store's language actions, and opens the shared create/edit dialog. The component is named `LocalesListPage` through a separate plain `<script>` block, so devtools and `<KeepAlive>` get a stable name.

---
[[target-repo_INDEX|← target-repo index]]
