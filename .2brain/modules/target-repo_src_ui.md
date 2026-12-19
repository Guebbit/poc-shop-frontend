---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/ui/
files: 58
updated: 2026-12-19T12:41:38.810215+00:00
---

# src/ui/

## Purpose

`src/ui/` holds the app's shared, presentation-level building blocks: reusable Vue composables, one Pinia store for confirm dialogs, one directive, and a set of components arranged in a small atomic-design hierarchy (molecules, organisms). Views and feature modules compose these pieces so that lists, forms, detail pages, dialogs, accessibility behaviour and touch/responsive handling stay consistent and are written once.

## Key parts

- **List and filter composables** (`composables/`)
  - `use-list-search`: apply filters from page 1, and clear them.
  - `use-list-url-state`: syncs filters, page and page size with the URL query. The store still owns the state.
  - `use-server-sort`: binds `filters.sort` to a table or select, and restarts from page 1.
  - `use-any-filter-choice`: maps an "All / Any" select (`null`) to a store filter (`undefined`).
  - `use-deleted-filter-options`: the `exclude` / `include` / `only` "Deleted" filter.
- **Write and form composables**
  - `use-row-actions`: one pipeline for row writes. It clears the alert, runs the write, toasts, optionally reloads, and routes failures into the alert. A confirmed variant asks first.
  - `use-hold-while-submitting`: stops an optimistic-update rollback from overwriting what the user typed.
  - `use-leave-guard`: warns before unsaved changes are lost.
  - `use-axios-upload-progress`: the shared Axios wiring for upload progress.
  - `use-translation-tab-order`: orders open language tabs on per-locale screens.
- **Device and accessibility composables**
  - `use-media-query`, `use-touch-friendly-size`, `use-fullscreen-dialog`, `use-return-focus`, `use-theme-color-meta`, `use-copy-to-clipboard`.
- **`dialog.ts`**: a Pinia store with an async, queued replacement for `confirm()`. It holds only the queue and promises, and a separate `DialogHost` component renders it.
- **`directives/focusable-scroll.ts`**: makes a `v-table`'s inner scroll wrapper keyboard-focusable and labelled.
- **`molecules/`**: small shared components.
  - Lists: `ListPagination`, `PageSizeSelect` (options in `page-size-options.ts`), `SortSelect`, `ListSearchActions`, `ListEmptyState`, `TableLoadingBar`, `RowDeletedChip`.
  - Details and forms: `ItemDetailField`, `DefinitionRow`, `FormImageUpload`, `LazyImage`, `CopyButton`, `InlineErrorAlert`.
  - Page chrome and static pages: `PageHeader`, `TourButton`, `StaticPageLinks`.
  - Legal and privacy placeholders: `LegalPlaceholder`, `LegalChecklistItem`, `BrowserStorageRow`.
- **`organisms/`**: larger shells such as `CardDetail` (the bare card used by detail-page cards) and `CardInfo` (an icon-tile info card). About 18 further files in the module are not itemised here.

## How it connects

The inputs describe `src/ui/` itself. They don't spell out its imports from `/`, `scripts/`, `scripts/audit/` or `src/infrastructure/`, so only what the file docs state is covered.

- Composables take their state from stores. `use-list-url-state`, `use-server-sort` and `use-list-search` work on a store's filter and page refs.
- `use-axios-upload-progress` wires Axios to the upload-progress tracker in `@guebbit/vue-toolkit`. Axios belongs to the app's request layer, which may live in `src/infrastructure/`. The docs don't confirm this.
- Several parts point to docs outside the module. `use-media-query` refers to `docs/understand/design-system.md`, and `InlineErrorAlert` refers to a request-flow doc.
- The `scripts/` and `scripts/audit/` links are not explained by the file docs. Several components cite axe accessibility rules, so audit tooling may be involved, but the inputs don't say.
- `TourButton` hands off to the app shell's `AppTourHost`, and `DialogHost` is mounted once by the layout. Both live outside this module.

## Where to start

- `composables/use-row-actions.ts` and `composables/use-list-url-state.ts` show how list pages are put together from these pieces.
- `dialog.ts` is a short, self-contained example of the store-plus-host pattern used for the shared confirm dialog.

## Connected modules
```mermaid
flowchart LR
    m_src_ui["src/ui/"]
    m_scripts["scripts/<br/>79 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_ui --- m_scripts
    m_src_ui --- m_scripts_audit
    m_src_ui --- m_src_infrastructure
    style m_src_ui stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_infrastructure|src/infrastructure/]]

## Files
- `src/ui/composables/use-any-filter-choice.ts` — Provides the mapping between a `v-select` and a store filter field for "All / Any" admin filters. The "any" item's value is `null` on screen. The store's filters object carries `undefined` for the same state. The file exists so this conversion lives in one place instead of being copied across eleven filters.
- `src/ui/composables/use-axios-upload-progress.ts` — This file is the app's single Axios wiring for the upload-progress tracker from `@guebbit/vue-toolkit`. Every form that submits a picked file shares it. It turns Axios upload events into a 0–1 progress value, and it only tracks a call when a file is attached.
- `src/ui/composables/use-copy-to-clipboard.ts` — A Vue composable that copies a text to the clipboard and always tells the user the outcome with a toast: a success message or a danger-styled failure message. It exists so a visitor who believes they copied something (a one-time secret, a bank reference, a long request id) and did not is never left unaware. The failure is as loud as the success.
- `src/ui/composables/use-deleted-filter-options.ts` — Provides the shared "Deleted" filter for admin lists whose records can be soft-deleted (products, users, orders). It defines the three values of the API's `deleted` search filter (`exclude`, `include`, `only`), the localized select options for them, and a wrapper that keeps the default `exclude` out of the URL.
- `src/ui/composables/use-fullscreen-dialog.ts` — A small Vue composable that centralizes the decision of when a dialog should go fullscreen. On phones, dialogs fill the screen instead of floating at a fixed `max-width`, which would cramp fields or letterbox a confirmation. Dialogs bind a single flag and never read the breakpoint themselves.
- `src/ui/composables/use-hold-while-submitting.ts` — Keeps an edit form's hydration source still while a save is in flight. The store's update is optimistic: it patches the record, then restores the old one if the save fails. If that record fed `activateAutoHydrate` directly, the rollback would overwrite what the user typed. This composable ensures a change the server did not confirm never reaches the form.
- `src/ui/composables/use-leave-guard.ts` — A Vue composable that warns before a half-typed form is thrown away. In-app navigation asks through the shared confirm dialog, and a tab close or reload gets the browser's own prompt. It stays silent when nothing would be lost: the form is clean, it was just saved, or the viewer is no longer signed in (a forced sign-out is not a chosen leave).
- `src/ui/composables/use-list-search.ts` — Provides the two handlers every filtered list page needs: apply the current filters starting from page 1, and clear all filters. It replaces the same four lines that five list pages each carried.
- `src/ui/composables/use-list-url-state.ts` — A Vue composable that keeps a list page's filters, page number and (optionally) page size in the URL query string, so a filtered view can be bookmarked, reloaded or shared. The store still owns the state. The composable copies the URL into the store's refs once on load, then writes the state back to the URL after each search or page change.
- `src/ui/composables/use-media-query.ts` — A small Vue composable that exposes a CSS media query as a reactive, read-only boolean ref, for example `useMediaQuery('(hover: hover)')`. It exists so components have one place to ask the browser about input modality (hover, pointer). Vuetify's `matchMedia` use covers only its theme and width breakpoints, and `@vueuse/core` is not a dependency. The module doc points to `docs/understand/design-system.md` for the rationale.
- `src/ui/composables/use-return-focus.ts` — A Vue composable that returns keyboard focus to the element that was focused when a dialog opened, once the dialog closes. It exists for dialogs with no `activator`: Vuetify has nothing to hand focus back to, so closing with Escape would drop focus to the page body and send keyboard users back to the top of the page.
- `src/ui/composables/use-row-actions.ts` — Provides a single pipeline for the writes a list row offers (delete, restore, revoke, a status move). It clears the list's blocking alert, runs the write, toasts the success, optionally reloads, and routes any failure into that same alert. A confirmed variant asks the viewer first and runs nothing on a "no".
- `src/ui/composables/use-server-sort.ts` — A Vue composable that binds a list page's `filters.sort` (a wire CSV string, so it can live in the URL) to the two things that edit it: a table's `v-model:sort-by` and a plain select. Any edit restarts the search from page 1, because the server sorts the whole result and a page number from the old order is meaningless.
- `src/ui/composables/use-theme-color-meta.ts` — Keeps the browser's address-bar colour in sync with the app's active Vuetify theme. `index.html` ships a `theme-color` pair keyed to `prefers-color-scheme`. That pair is correct before the app boots and for the `system` theme. It is wrong when a visitor forces dark on a light OS, or light on a dark OS. This composable fixes that case.
- `src/ui/composables/use-touch-friendly-size.ts` — Centralizes touch-target sizing for the UI. Row-action buttons default to Vuetify's `small` size (28px) for desktop density, but a finger needs about 44px, so these composables switch to larger sizes where a tap replaces a mouse click. "Touch" is detected from two inputs because neither is enough alone: viewport width (Vuetify's `mobile`, below `sm`) catches phones, and the `(pointer: coarse)` media query catches touch tablets and laptops wider than that.
- `src/ui/composables/use-translation-tab-order.ts` — A Vue composable that derives the ordered list of open language tabs for per-locale translation screens. Several screens read different records (`form.translations`, `drafts`) but need the same ordering, so the logic lives here.
- `src/ui/dialog.ts` — A Pinia store that provides an async, queued replacement for `globalThis.confirm()`. Callers push a question and await a boolean promise. The store holds only the queue and the promises. It doesn't import Vuetify or render anything, so it can be tested in jsdom without a component tree. Rendering is done by a separate host component, `DialogHost`, which the layout mounts once.
- `src/ui/directives/focusable-scroll.ts` — Vue directive that makes the horizontally scrolling inner wrapper of a Vuetify `v-table` reachable by keyboard and nameable for screen readers. `v-table` scrolls inside a `.v-table__wrapper` div that offers no way to focus or label it, so keyboard users can't scroll it (axe rule `scrollable-region-focusable`). The directive is applied to the `v-table` and fixes up that inner div.
- `src/ui/molecules/BrowserStorageRow.vue` — A Vue single-file component that renders one `<tr>` of the privacy page's cookies-and-storage table. Each cell is a translation key under `browser-storage`. The table's owner and each module that fills it render this same row component, so the cells stay consistent.
- `src/ui/molecules/CopyButton.vue` — An icon-only button that copies a given text to the clipboard and toasts the outcome (success or failure). The copy icon is built into the button, so callers cannot ship one without a glyph. It is a single-root component, so `data-test` falls through to the `v-btn`.
- `src/ui/molecules/DefinitionRow.vue` — A single label/value row for a `<dl>`. It is a dense, underlined row meant for panels that list many facts at once. `ItemDetailField` is the alternative: a bordered tile with an icon, used on detail pages. The value is passed as a slot, so callers can colour or wrap it without this component needing to know why.
- `src/ui/molecules/FormImageUpload.vue` — An image-picker form field: a Vuetify `v-file-input` with a live preview of the picked file (or the record's existing image) and an optional upload-progress bar. The parent controls the progress through a prop. It gives image-upload forms one consistent field with shared labels, hints and error handling.
- `src/ui/molecules/InlineErrorAlert.vue` — A small molecule that renders a blocked workflow's error inline as a Vuetify `<v-alert>` with `role="alert"`, so assistive tech announces it as soon as it appears. It exists instead of a toast because a screen reader has usually moved past the toast queue by the time someone returns to the form. It pairs with `useBlockingError`. The file's docs say which failures belong inline and which belong in a toast, and they point to a request-flow doc for that.
- `src/ui/molecules/ItemDetailField.vue` — A read-only Vue component that detail pages use to render one label/value pair. Each field shows an icon tile beside the label and value. The tile's color follows the page accent (`--detail-accent`), which the parent view sets.
- `src/ui/molecules/LazyImage.vue` — A Vue single-file component that renders one record's picture in three tiers: a blurred thumbnail first, the full image lazily on top, and a bundled placeholder icon when there is no image. It centralizes four things every stored-image site needs. It resolves API paths against the API host, shows a stand-in for missing images, defers off-screen loads, and reserves a box of known proportions so rows don't jump.
- `src/ui/molecules/LegalChecklistItem.vue` — Renders one `<li>` line of the checklist in the red missing-text box. It shows a description of the legal text the operator must write, followed by Latin filler text. It carries no legal wording itself. Its text is a constant passed in as a prop, not a locale key, because legal text never goes through the runtime dictionary.
- `src/ui/molecules/LegalPlaceholder.vue` — A placeholder shown on the Terms, Privacy and Legal notice pages until the operator supplies the real legal text. It renders a red error box saying the legal text is missing and describing what that text must cover, followed by lorem ipsum. It contains no legal wording on purpose, so a base template can't ship words that someone might mistake for their own. The operator is expected to replace this component in the view before going live.
- `src/ui/molecules/ListEmptyState.vue` — The shared empty state shown by any list that has no rows. It renders a title, a 64px secondary-coloured icon and an optional actions area. The component owns the icon's styling, so individual lists don't repeat it.
- `src/ui/molecules/ListPagination.vue` — A thin wrapper around Vuetify's `v-pagination` for paged lists. It renders nothing when there is one page or fewer, labels the pager for assistive tech, shows fewer page buttons on phones, and rescues keyboard/screen-reader focus if the pager disappears while focus is inside it.
- `src/ui/molecules/ListSearchActions.vue` — The button row that closes every admin list's filter form. It renders a Search submit button and a Reset button, plus a default slot for page-specific additions such as a spacer with a Create link, or an Export button.
- `src/ui/molecules/PageHeader.vue` — A page hero (header) component. Views whose title is not simply `route.meta.title` translated (for example, a dynamic title or richer markup) render this themselves at the top of their own body.
- `src/ui/molecules/PageSizeSelect.vue` — A reusable page-size picker for paginated lists. It wraps a `v-select` over a small set of row counts and binds directly to a search composable's `pageSize` ref. This replaces the same markup that every paginated list used to repeat.
- `src/ui/molecules/RowDeletedChip.vue` — A small "Deleted" chip shown on rows of soft-deletable lists (products, users, orders) whose `deletedAt` is set. The component fixes only the chip's appearance and its test hook. The calling list decides when to render it.
- `src/ui/molecules/SortSelect.vue` — A "Sort by" picker for lists shown as cards rather than tables. It wraps a `v-select` over a small set of server sort tokens (such as `-price` or `title`) and puts an entry for the default order first. It does no i18n of its own, so callers pass translated labels. Tables sort from their column headers instead.
- `src/ui/molecules/StaticPageLinks.vue` — Renders the cross-links shown at the bottom of every prose page (terms, privacy, legal). It lists the other pages in `STATIC_PAGES`, the same set the footer links. Keeping it as one component stops the pages from drifting on which siblings they link. A page whose route isn't registered in this build is left out instead of linking to a missing route.
- `src/ui/molecules/TableLoadingBar.vue` — A loading bar for a `v-data-table`, meant to be passed through its `#loader` slot. It replaces Vuetify's built-in loading bar, whose `role="progressbar"` has no accessible name (a `serious` axe violation). The replacement carries a translated `aria-label`.
- `src/ui/molecules/TourButton.vue` — The "?" help button that a page with a guided tour displays. It contains no tour logic. Clicking it adds `?tour=<id>` to the current route's query. The app shell's `AppTourHost` handles that query, as do the account menu and docs links. The button is hidden when the deployment has tours turned off.
- `src/ui/molecules/page-size-options.ts` — Holds the default page-size options (row counts) that `PageSizeSelect.vue` offers. It lives in its own file because a `<script setup>` component cannot carry a runtime named export that callers might want independently of the component.
- `src/ui/organisms/CardDetail.vue` — The bare card shell that every detail-page card renders through (`ItemDetailHero`, stat tiles, the main content card). It wraps a flat, bordered `v-card` and can optionally render a heading block (title, subtitle, and an actions slot) above the content.
- `src/ui/organisms/CardInfo.vue` — An icon-tile info card. It shows a square gradient tile, colored by a theme accent, next to a title and a description. It is a small presentational component. The only logic is choosing the tile's color classes.
- `src/ui/organisms/CardMaterialStat.vue` — A small stat tile built on Vuetify's `v-card`. It shows a title label, a large headline value and an optional subtitle. The card's top border is colored by a theme accent. The only logic is building the Vuetify `border` prop string. The rest is layout.
- `src/ui/organisms/DataTable.vue` — A generic (`T extends object`) wrapper around Vuetify's `v-data-table`. It converts the app's `CoreDataTableHeader<T>` definitions into Vuetify headers, forwards the `header.*` and `item.*` slots the caller provides, and replaces Vuetify's loader with the accessible `TableLoadingBar`. It also offers two opt-in behaviours, single-row selection and sorting, which the component enables by checking whether the matching `update:*` listener is bound.
- `src/ui/organisms/DialogHost.vue` — Confirmation dialog host, mounted once by the layout. It renders the front entry of the dialog store's queue as a Vuetify `alertdialog`, one question at a time. Components that need a confirmation call `useDialogStore().confirm(...)` and never render a dialog themselves. Restyling every confirmation in the app is therefore an edit to this file.
- `src/ui/organisms/DialogShell.vue` — A thin wrapper around `v-dialog` that every form or step dialog sits in. It makes the dialog fullscreen on a phone, names it by its own heading for assistive tech, and returns focus to the opener when it closes. It renders no markup of its own. The caller supplies the `v-card` and its content.
- `src/ui/organisms/FormCard.vue` — A reusable card for single-form pages: the fields, one submit button, and an optional text link back. It exists because the create pages (`ProductCreate`, `UserCreate`) shared the same skeleton and differed only in their fields and script. The page owns its layout, so the card does not use `LayoutDefault` (same reasoning as its sibling `ItemDetailLayout`).
- `src/ui/organisms/ItemDetailHero.vue` — The hero block at the top of a detail page. It shows the record's picture, or a fallback icon tile if the record type has no picture. Beside that it shows the eyebrow, title and description. Whether a picture renders is controlled by `hasImage`, a property of the record's type. It is not inferred from whether `imageUrl` is present.
- `src/ui/organisms/ItemDetailLayout.vue` — Shared page skeleton for entity detail/edit pages (product, order, user, etc.). It arranges a hero, optional stat tiles, a main card, an optional aside and optional page-level actions. It also sets the `--detail-accent` CSS variable, so `ItemDetailField`, `ItemDetailHero` and chips nested inside pick up the entity's accent color.
- `src/ui/organisms/RecordAsideCard.vue` — The right-hand summary card of a detail or edit page. It shows an accent tile with the record's title and description, then one labelled row per entry in `fields`, then any extra content from the default slot. It knows nothing about the record. Labels and values arrive already translated and formatted, so any module can use it.
- `src/ui/organisms/SecretRevealModal.vue` — A blocking dialog that shows a plaintext secret exactly once, for example a webhook subscription secret or a minted API key. It is shared by every module that mints a machine credential. Only the wording differs per caller. It follows the pattern of `src/modules/account/components/TwoFactorBackupCodes.vue`: the visitor can't dismiss it and must tick a confirmation checkbox to continue.
- `src/ui/organisms/TranslationTabs.vue` — The shared per-locale tab bar used by the product create/edit forms and the generic entity-translations screen. It shows one tab per open locale and an optional error badge on each tab. It also has an "add language" picker and a single remove button that acts on the active tab. It is presentational only. The caller owns the per-locale data and its ordering (see `useTranslationTabOrder`).
- `src/ui/organisms/data-table-headers.ts` — Defines the column-definition types that `DataTable` accepts. It lives in its own module because the two header shapes form a union, and `<script setup>` allows an exported `interface` but not an exported `type`.
- `src/ui/organisms/dialog-width.ts` — Defines the three named dialog widths the app uses, so a dialog states which tier it belongs to instead of repeating a pixel value. It is intentionally not a `VDialog` default: some dialogs need a different width, and a default would hide which width a given call site gets.
- `src/ui/types.ts` — Shared UI-layer types used across organisms and molecules. It lives apart from any one component so neither side of the union has to import the other. It holds the theme-colour typing, the accent type, the row shape for detail cards, and a small filter-type helper.
- `src/ui/vuetify/breakpoints.ts` — Single home for display configuration: the breakpoint thresholds and the width under which Vuetify treats a screen as "mobile". The thresholds mirror Tailwind's (`src/styles/main.css`) so that `useDisplay()`, `VRow`/`VCol` and `sm:`/`md:`/`lg:` classes agree. Vuetify's own defaults don't line up with Tailwind's, so they are overridden here.
- `src/ui/vuetify/field-error.ts` — Provides a single helper that binds a form field's error state in two ways at once. It sets Vuetify's `error-messages`, which is the visible message. It also sets `aria-invalid`, which screen readers announce and which the form toolkit's `revealErrors()` looks for when it focuses the first invalid field. Components spread the result with `v-bind`.
- `src/ui/vuetify/icons.ts` — Makes lucide (`lucide-vue-next`) the icon system for Vuetify. It keeps the app on one icon library and avoids shipping the `@mdi/font` icon-font payload. Vuetify's internal icon names resolve to lucide components, and views can also pass lucide components directly to any `icon` prop.
- `src/ui/vuetify/index.ts` — Creates and default-exports the app's single Vuetify instance, wiring together the theme, icon set, locale and component `defaults`. It is installed by `src/main.ts`. Vuetify owns colour, typography and component defaults. Tailwind owns spacing, type size, z-index and layout, and aliases the Vuetify colours (see `src/styles/main.css`). Downstream forks restyle the app by editing `src/ui/vuetify/theme.ts` and the `defaults` block here.
- `src/ui/vuetify/theme.ts` — Holds the Vuetify theme as plain data: the light and dark colour maps, the settings for generated colour variations, and a few colour-name lists. It is separate from `index.ts` on purpose. `index.ts` builds the Vuetify instance (it imports `vuetify/styles`, the icon set and a storage read), so a lint rule or a spec can't load it. This file imports only a type from `vuetify`, so tooling and the app read the same colours.

---
[[target-repo_INDEX|← target-repo index]]
