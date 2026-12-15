---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/ui/
files: 58
updated: 2026-12-14T15:20:50.278941+00:00
---

# src/ui/

## Purpose

`src/ui/` is the app's shared presentation layer. It holds the reusable Vue building blocks that views and features compose: small display components, shell components for cards and detail pages, composables for common UI behavior (filters, pagination, dialogs, accessibility, clipboard, theming), a queued confirmation-dialog store, and a table-scrolling directive. It carries no business logic or legal wording of its own.

## Key parts

- **`composables/` – list and filter plumbing**
  - `use-list-search`: apply-filters-from-page-1 and clear handlers.
  - `use-list-url-state`: copies filters, page and page size between the URL query and the store.
  - `use-server-sort`: binds `filters.sort` to a table's `sort-by` or a select, restarting from page 1.
  - `use-any-filter-choice` and `use-deleted-filter-options`: shared "All/Any" and "Deleted" (`exclude`/`include`/`only`) filter handling.
  - `use-row-actions`: one pipeline for row writes (clear alert, run, toast, optional reload, route errors to the alert), with a confirmed variant.
- **`composables/` – forms and dialogs**
  - `use-leave-guard`: warns before a dirty form is discarded.
  - `use-hold-while-submitting`: keeps an edit form's hydration source still during an optimistic save so a rollback doesn't overwrite typed input.
  - `use-fullscreen-dialog` and `use-return-focus`: dialog sizing on phones and keyboard focus restoration.
  - `use-axios-upload-progress`: the app's single Axios wiring for the `@guebbit/vue-toolkit` upload-progress tracker.
  - `use-translation-tab-order`: ordering of per-locale translation tabs.
- **`composables/` – environment and feedback**
  - `use-copy-to-clipboard`: always toasts success or failure.
  - `use-media-query`: reactive media-query ref.
  - `use-touch-friendly-size`: 44px touch targets where taps replace clicks.
  - `use-theme-color-meta`: syncs the browser address-bar colour with the active Vuetify theme.
- **`dialog.ts`** – the Pinia `useDialogStore`, an async, queued replacement for `globalThis.confirm()`. It holds only the queue and promises and has no Vuetify import, so it can be tested without a component tree.
- **`directives/focusable-scroll.ts`** – makes a `v-table`'s inner scroll wrapper keyboard-focusable and labelled.
- **`molecules/`** – small components:
  - List support: `ListPagination`, `PageSizeSelect` (with `page-size-options.ts`), `SortSelect`, `ListSearchActions`, `ListEmptyState`, `RowDeletedChip`, `TableLoadingBar`.
  - Detail and layout: `PageHeader`, `ItemDetailField`, `DefinitionRow`.
  - Media and forms: `LazyImage`, `FormImageUpload`, `CopyButton`, `InlineErrorAlert`.
  - Static and legal pages: `StaticPageLinks`, `LegalPlaceholder`, `LegalChecklistItem`, `BrowserStorageRow`.
  - Tours: `TourButton`, which adds `?tour=<id>` to the route.
- **`organisms/`** – larger shells such as `CardDetail` (the bordered card shell for detail pages) and `CardInfo` (icon-tile info card). About 18 more files are not listed in the evidence provided.

## How it connects

- **`src/app/`**: the app shell hosts behavior that `src/ui` triggers. For example, `TourButton` only sets a query parameter, and the shell's `AppTourHost` opens the tour. `StaticPageLinks` lists the same `STATIC_PAGES` set the footer uses and omits pages whose routes the build doesn't ship.
- **`docs/`**: the rationale lives there. `use-media-query` points to `docs/understand/design-system.md`, and `InlineErrorAlert` points to a request-flow doc on inline errors versus toasts.
- **`src/infrastructure/`**: the composables and molecules sit between the stores and the UI. They work with store-owned state such as filters and optimistic updates, and with API paths and Axios calls (`LazyImage` resolves paths against the API host).
- **Repository root, `scripts/`, `scripts/audit/`**: the evidence shows no specific link. The accessibility fixes (axe rules for scrollable regions and unnamed progress bars) suggest an audit relationship, but this is not confirmed.

## Where to start

- `src/ui/dialog.ts`: a compact example of the module's design style (headless store, no rendering knowledge) and the entry point for confirmations.
- `src/ui/composables/use-list-url-state.ts` together with `use-list-search.ts`: they show how list pages tie store, URL and the list molecules together.

## Connected modules
```mermaid
flowchart LR
    m_src_ui["src/ui/"]
    m_docs["docs/<br/>25 files"]
    m_scripts["scripts/<br/>71 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_app["src/app/<br/>31 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_ui --- m_docs
    m_src_ui --- m_scripts
    m_src_ui --- m_scripts_audit
    m_src_ui --- m_src_app
    m_src_ui --- m_src_infrastructure
    style m_src_ui stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs|docs/]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_app|src/app/]] · [[target-repo_src_infrastructure|src/infrastructure/]]

## Files
- `src/ui/composables/use-any-filter-choice.ts` — Provides the mapping between a `v-select` and a store filter field for "All / Any" admin filters. The "any" item's value is `null` on screen. The store's filters object carries `undefined` for the same state. The file exists so this conversion lives in one place instead of being copied across eleven filters.
- `src/ui/composables/use-axios-upload-progress.ts` — This file is the app's single Axios wiring for the upload-progress tracker from `@guebbit/vue-toolkit`. Every form that submits a picked file shares it. It turns Axios upload events into a 0–1 progress value, and it only tracks a call when a file is attached.
- `src/ui/composables/use-copy-to-clipboard.ts` — A Vue composable that copies a text to the clipboard and always tells the user the outcome with a toast: a success message or a danger-styled failure message. It exists so a visitor who believes they copied something (a one-time secret, a bank reference, a long request id) and did not is never left unaware. The failure is as loud as the success.
- `src/ui/composables/use-deleted-filter-options.ts` — Provides the shared "Deleted" filter for admin lists whose records can be soft-deleted (products, users, orders). It defines the three values of the API's `deleted` search filter (`exclude`, `include`, `only`), the localized select options for them, and a wrapper that keeps the default `exclude` out of the URL.
- `src/ui/composables/use-fullscreen-dialog.ts` — Provides a single shared flag that tells dialogs whether to go fullscreen. On a phone-sized viewport, dialogs fill the screen instead of floating at a fixed `max-width`, which would cramp fields or letterbox a confirmation. A dialog binds `:fullscreen="fullscreen"` and never reads the breakpoint itself.
- `src/ui/composables/use-hold-while-submitting.ts` — Keeps an edit form's hydration source still while a save is in flight. The store's update is optimistic: it patches the record, then restores the old one if the save fails. If that record fed `activateAutoHydrate` directly, the rollback would overwrite what the user typed. This composable ensures a change the server did not confirm never reaches the form.
- `src/ui/composables/use-leave-guard.ts` — Vue composable that warns before a half-typed form (one that creates or edits a lasting record) is discarded. In-app navigation asks through the shared confirm dialog, and a tab close or reload gets the browser's own prompt. It stays silent when nothing would be lost: the form is clean, it was just saved, or the viewer is no longer signed in (a forced sign-out is not a choice to leave).
- `src/ui/composables/use-list-search.ts` — Provides the two handlers every filtered list page needs: apply the current filters starting from page 1, and clear all filters. It replaces four-line blocks that were duplicated across five list pages.
- `src/ui/composables/use-list-url-state.ts` — A Vue composable that keeps a list page's filters, page number and (optionally) page size in the URL query string, so a filtered view can be bookmarked, reloaded or shared. The store still owns the state. The composable copies the URL into the store's refs once on load, then writes the state back to the URL after each search or page change.
- `src/ui/composables/use-media-query.ts` — A small Vue composable that exposes a CSS media query as a reactive, read-only boolean ref, for example `useMediaQuery('(hover: hover)')`. It exists so components have one place to ask the browser about input modality (hover, pointer). Vuetify's `matchMedia` use covers only its theme and width breakpoints, and `@vueuse/core` is not a dependency. The module doc points to `docs/understand/design-system.md` for the rationale.
- `src/ui/composables/use-return-focus.ts` — A Vue composable that returns keyboard focus to the element that held it before a dialog opened, once the dialog closes. It exists for dialogs with no `activator`: Vuetify has nothing to hand focus back to, so closing with Escape would drop focus to the page body and send keyboard users back to the top of the page.
- `src/ui/composables/use-row-actions.ts` — Provides a single pipeline for the writes a list row offers (delete, restore, revoke, a status move). It clears the list's blocking alert, runs the write, toasts the success, optionally reloads, and routes any failure into that same alert. A confirmed variant asks the viewer first and runs nothing on a "no".
- `src/ui/composables/use-server-sort.ts` — A Vue composable that binds a list page's `filters.sort` (a wire CSV, so it can live in the URL) to the two things that edit it: a table's `v-model:sort-by` and a plain select. Either edit restarts the search from page 1, because the server sorts the whole result and page 3 of the old order means nothing in the new one.
- `src/ui/composables/use-theme-color-meta.ts` — Keeps the browser's address-bar colour in sync with the app's active Vuetify theme. `index.html` ships a `theme-color` pair keyed to `prefers-color-scheme`. That pair is correct before the app boots and for the `system` theme. It is wrong when a visitor forces dark on a light OS, or light on a dark OS. This composable fixes that case.
- `src/ui/composables/use-touch-friendly-size.ts` — Centralizes touch-target sizing for Vuetify components. Row-action buttons default to `small` (28px) for desktop density, which is below the 44px a finger needs. These composables switch to a 44px size wherever a tap replaces a mouse click.
- `src/ui/composables/use-translation-tab-order.ts` — Provides a Vue composable that derives the ordered list of open language tabs for a per-locale translation record. Several per-locale translation screens read different records (`form.translations`, `drafts`) but need the same ordering. This file keeps that logic in one place.
- `src/ui/dialog.ts` — A Pinia store (`useDialogStore`) that replaces the synchronous `globalThis.confirm()` with an async, themeable, queued confirmation. Callers push a request and await a boolean. The store holds only the queue and the promises. It has no Vuetify import and no rendering knowledge, so it can be tested in jsdom without a component tree.
- `src/ui/directives/focusable-scroll.ts` — Vue directive that makes the horizontally scrolling inner wrapper of a Vuetify `v-table` reachable by keyboard and nameable for screen readers. `v-table` scrolls inside a `.v-table__wrapper` div that offers no way to focus or label it, so keyboard users can't scroll it (axe rule `scrollable-region-focusable`). The directive is applied to the `v-table` and fixes up that inner div.
- `src/ui/molecules/BrowserStorageRow.vue` — A Vue single-file component that renders one `<tr>` of the privacy page's cookies-and-storage table. Each cell is a translation key under `browser-storage`. The table's owner and every module that fills the table render this same row component, so the cells stay consistent.
- `src/ui/molecules/CopyButton.vue` — An icon-only button that copies a given text to the clipboard and toasts the outcome (success or failure). The copy icon is built into the button, so callers cannot ship one without a glyph. It is a single-root component, so `data-test` falls through to the `v-btn`.
- `src/ui/molecules/DefinitionRow.vue` — A single label/value row for a `<dl>`. It is a dense, underlined row meant for panels that list many facts at once. `ItemDetailField` is the alternative: a bordered tile with an icon, used on detail pages. The value is passed as a slot, so callers can colour or wrap it without this component needing to know why.
- `src/ui/molecules/FormImageUpload.vue` — An image-picker form field: a Vuetify `v-file-input` with a live preview of the picked file (or the record's existing image) and an optional upload-progress bar. The parent controls the progress through a prop. It gives image-upload forms one consistent field with shared labels, hints and error handling.
- `src/ui/molecules/InlineErrorAlert.vue` — A small molecule that renders a blocked workflow's error inline as a Vuetify `<v-alert>` with `role="alert"`, so assistive tech announces it as soon as it appears. It exists instead of a toast because a screen reader has usually moved past the toast queue by the time someone returns to the form. It pairs with `useBlockingError`. The file's docs say which failures belong inline and which belong in a toast, and they point to a request-flow doc for that.
- `src/ui/molecules/ItemDetailField.vue` — A read-only Vue component that detail pages use to show one label/value pair. It renders an accent-colored icon tile beside an uppercase label and its value. The tile color follows the page accent (`--detail-accent`), which the parent view sets.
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
- `src/ui/molecules/StaticPageLinks.vue` — Renders the cross-link navigation at the bottom of every prose page (terms, privacy, legal). It lists the other pages from `STATIC_PAGES`, the same set the footer links. Keeping it in one component stops the pages from drifting on which siblings they link. A page whose route this build doesn't ship is left out, so there are no links to missing routes.
- `src/ui/molecules/TableLoadingBar.vue` — A loading bar for a `v-data-table`, meant to be passed through its `#loader` slot. It replaces Vuetify's built-in loading bar, whose `role="progressbar"` has no accessible name (a `serious` axe violation). The replacement carries a translated `aria-label`.
- `src/ui/molecules/TourButton.vue` — A small "?" help button that a page with a guided tour displays. It contains no tour logic. Clicking it adds `?tour=<id>` to the current route's query, the same entry point the account menu and docs links use. The app shell's `AppTourHost` then opens the tour. The button is hidden when the deployment has tours turned off.
- `src/ui/molecules/page-size-options.ts` — Holds the default page-size options (row counts) that `PageSizeSelect.vue` offers. It lives in its own file because a `<script setup>` component cannot carry a runtime named export that callers might want independently of the component.
- `src/ui/organisms/CardDetail.vue` — The bare card shell that every detail-page card renders through (`ItemDetailHero`, stat tiles, the main content card). It wraps a flat, bordered `v-card` and can optionally render a heading block (title, subtitle, and an actions slot) above the content.
- `src/ui/organisms/CardInfo.vue` — An icon-tile info card: a gradient square keyed to a theme accent, beside a title and a description. It is a Vue single-file component (`<script setup lang="ts">`). `accentClass` is the only logic, and the rest is layout.
- `src/ui/organisms/CardMaterialStat.vue` — A small stat tile built on Vuetify's `v-card`. It shows a title label, a large headline value and an optional subtitle. The card's top border is colored by a theme accent. The only logic is building the Vuetify `border` prop string. The rest is layout.
- `src/ui/organisms/DataTable.vue` — A generic (`T extends object`) wrapper around Vuetify's `v-data-table`. It converts the app's `CoreDataTableHeader<T>` definitions into Vuetify headers and forwards only the `header.*` and `item.*` slots the caller provides. It swaps in the accessible `TableLoadingBar`. It adds two opt-in behaviours, single-row selection and sorting. Each is enabled only if the parent binds the matching `update:*` listener.
- `src/ui/organisms/DialogHost.vue` — Confirmation dialog host, mounted once by the layout. It reads the dialog store's queue and renders the front entry as a Vuetify `v-dialog` with `role="alertdialog"`. Components that need a confirmation call `useDialogStore().confirm(...)` and never render a dialog themselves. Restyling every confirmation in the app means editing this file.
- `src/ui/organisms/DialogShell.vue` — A thin wrapper around `v-dialog` that every form or step dialog sits in. It makes the dialog fullscreen on a phone, names it by its own heading for assistive tech, and returns focus to the opener when it closes. It renders no markup of its own. The caller supplies the `v-card` and its content.
- `src/ui/organisms/FormCard.vue` — A reusable card for single-form pages. It renders the fields, one submit button and an optional text link back, so views like `ProductCreate` and `UserCreate` only supply their own fields and script. It is a sibling of `ItemDetailLayout`. It doesn't use `LayoutDefault`, because the page owns its layout.
- `src/ui/organisms/ItemDetailHero.vue` — The hero block at the top of a detail page. It shows the record's picture, or a fallback icon tile if the record type has no picture. Beside that it shows the eyebrow, title and description. Whether a picture renders is controlled by `hasImage`, a property of the record's type. It is not inferred from whether `imageUrl` is present.
- `src/ui/organisms/ItemDetailLayout.vue` — A shared page skeleton for entity detail/edit pages (product, order, user, etc.). It arranges a hero, an optional row of stat tiles, a main card with an optional aside, and an optional actions row. It also sets the CSS variable `--detail-accent`, so child components such as `ItemDetailField`, `ItemDetailHero` and chips pick up the entity's accent color.
- `src/ui/organisms/RecordAsideCard.vue` — The right-hand summary card of a detail or edit page. It shows an accent tile with the record's title and description, then one labelled row per entry in `fields`, then any extra content from the default slot. It knows nothing about the record. Labels and values arrive already translated and formatted, so any module can use it.
- `src/ui/organisms/SecretRevealModal.vue` — A blocking dialog that shows a plaintext secret exactly once, so the user can copy and save it before continuing. Any module that mints a machine credential can use it, for example webhook subscription secrets or API keys. Only the wording differs between callers. It is modeled on `src/modules/account/components/TwoFactorBackupCodes.vue`.
- `src/ui/organisms/TranslationTabs.vue` — The shared per-locale tab bar used by the product create/edit forms and the generic entity-translations screen. It shows one tab per open locale and an optional error badge on each tab. It also has an "add language" picker and a single remove button that acts on the active tab. It is presentational only. The caller owns the per-locale data and its ordering (see `useTranslationTabOrder`).
- `src/ui/organisms/data-table-headers.ts` — Defines the column-definition types that `DataTable` accepts. It lives in its own module because the two header shapes form a union, and `<script setup>` allows an exported `interface` but not an exported `type`.
- `src/ui/organisms/dialog-width.ts` — Defines the three named dialog widths the app uses, so a dialog states which tier it belongs to instead of repeating a pixel value. It is intentionally not a `VDialog` default: some dialogs need a different width, and a default would hide which width a given call site gets.
- `src/ui/types.ts` — Shared UI-layer types used across organisms and molecules. It lives apart from any one component so neither side of the union has to import the other. It holds the theme-colour typing, the accent type, the row shape for detail cards, and a small filter-type helper.
- `src/ui/vuetify/breakpoints.ts` — Single home for display configuration: the viewport breakpoint thresholds and the width under which Vuetify treats a screen as "mobile". The thresholds mirror Tailwind's (defined in `src/styles/main.css`), so Vuetify's `useDisplay()`, `VRow`/`VCol`, and Tailwind's `sm:`/`md:`/`lg:` classes agree on where the layout changes. Vuetify's own defaults don't line up with Tailwind's, so they are overridden here.
- `src/ui/vuetify/field-error.ts` — Provides a single helper that binds a form field's error state in two ways at once. It sets Vuetify's `error-messages`, which is the visible message. It also sets `aria-invalid`, which screen readers announce and which the form toolkit's `revealErrors()` looks for when it focuses the first invalid field. Components spread the result with `v-bind`.
- `src/ui/vuetify/icons.ts` — Makes lucide (`lucide-vue-next`) the icon system for Vuetify. It keeps the app on one icon library and avoids shipping the `@mdi/font` icon-font payload. Vuetify's internal icon names resolve to lucide components, and views can also pass lucide components directly to any `icon` prop.
- `src/ui/vuetify/index.ts` — Creates and exports the app's single Vuetify instance. It combines the theme, icon set, locale and component `defaults` in one place. Vuetify owns colour, typography and component defaults. Tailwind owns spacing, type size, z-index and layout, and aliases the Vuetify colours (see `src/styles/main.css`). Downstream projects restyle the app by editing `src/ui/vuetify/theme.ts` and the `defaults` block here.
- `src/ui/vuetify/theme.ts` — Holds the Vuetify theme as plain data: the light and dark colour maps, the settings for generated colour variations, and a few colour-name lists. It is separate from `index.ts` on purpose. `index.ts` builds the Vuetify instance (it imports `vuetify/styles`, the icon set and a storage read), so a lint rule or a spec can't load it. This file imports only a type from `vuetify`, so tooling and the app read the same colours.

---
[[target-repo_INDEX|← target-repo index]]
