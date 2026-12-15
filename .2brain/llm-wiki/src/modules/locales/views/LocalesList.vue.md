---
source: src/modules/locales/views/LocalesList.vue
source_sha256: 35017252fb993e52c9ae4aaa48f9206beaf65b078f9f130e6fb76e0eea21f9c6
context_sha256: 98479b70ac176601f6e85b877837bd5165027e4ba597afc0f4080b2053a94f75
generated_at: 2026-12-14T11:32:01.367947+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/views/LocalesList.vue

## Purpose
Route view for the languages board: a thin CRUD screen over the merged language manifest. It lists `Language` rows from both tiers (static and dynamic), writes through the locales store's language actions, and opens the shared create/edit dialog. The component is named `LocalesListPage` through a separate plain `<script>` block, so devtools and `<KeepAlive>` get a stable name.

## Key elements
- **Store wiring**: `useLocalesStore()` is held whole. `storeToRefs` supplies `capabilities`, `apps`, `defaultLocale`, `fallbackLocale` and `loading`.
- **`tableHeaders`**: computed columns for `tag`, `name`, `nativeName`, `direction`, `apps`, `source`, `entryCount`, `revision`, `active`, and a synthetic `actions` column. The actions cell is rendered through the `item.actions` slot.
- **Dialog state**: `formOpen`, `editing` (absent means create) and `languageDialog`. The `languageDialog` ref is used to call the dialog's `applyServerErrors`.
- **`openCreate` / `openEdit`**: both open the dialog and clear the save error. `openEdit` also calls `fetchLanguage(tag)`, because only the item read gives the transport the `ETag` that the save sends as `If-Match`.
- **`handleSave`**: calls `editLanguage` (name, nativeName and direction only) or `createLanguage`, then toasts and closes the dialog.
  - A 412 response is routed to `handleStaleSave`.
  - Other errors go to `languageDialog.applyServerErrors`, such as a duplicate tag. Unmapped errors, or a missing dialog ref, go to `reportSaveError`, which blocks the dialog in place.
- **`useStaleRecord`**: handles a 412 on save. `reloadLatest` re-fetches the language, closes the dialog for a tick with `nextTick`, then reopens it on the fresh row so the form refills and the `ETag` refreshes.
- **`handleSwitch`**: `singleFlight`-wrapped. It calls `activateLanguage` or `deactivateLanguage`, then toasts. Failures go to `reportDeleteError`.
- **`handleDelete`**: `singleFlight`-wrapped. It opens a confirm through `useDialogStore().confirm`, using a different message when the language is active. The message includes the tag and `entryCount`, which is also passed as the plural count. If accepted, it calls `removeLanguage` and toasts.
- **`useBlockingError` (two instances)**: `saveError` for the dialog, and `deleteError` for the board-level alert covering switch and delete.
- **`appKind(id)`**: looks up an app's kind in `apps`, defaulting to `frontend` until the registry answers.
- **`load` / `loadFailed`**: on mount, calls `fetchLanguages` and `fetchApps`. Both failures toast through `useAmbientError`. A failed languages read also sets `loadFailed`, so the page doesn't claim "no languages".
- **`rowActionSize`**: from `useTouchFriendlySize`. Row-action buttons are `small` on desktop and larger below `sm`, for touch targets.
- **Template**: root `#locales-list-page` with an intro line and a `dictionary-link` button to the `LocalesDictionary` route, via `routerLinkI18n`. The rest of the template is not covered here.

## Relationships
- **`src/modules/locales/store.ts`** (`useLocalesStore`): the source of all data and the target of all writes. The actions used are `fetchLanguages`, `fetchLanguage`, `fetchApps`, `createLanguage`, `editLanguage`, `activateLanguage`, `deactivateLanguage` and `removeLanguage`.
- **`src/modules/locales/components/LanguageFormDialog.vue`**: the shared create/edit dialog. This view drives it through `formOpen` and `editing`, and calls its `applyServerErrors`. It also uses the dialog's `error` slot for `saveError`.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor, but no logger use is visible in the shown portion of the file.
- **`src/modules/locales/tests/confirm-once.spec.ts`** and **`src/modules/locales/tests/languages-list-actions.spec.ts`**: specs covering this view's confirm and row-action behavior. This is inferred from their names, not from their contents.
- **Shared UI and utilities**: `DataTable`, `ListEmptyState`, `InlineErrorAlert`, `useDialogStore`, `singleFlight`, `useBlockingError`, `useStaleRecord`, `useAmbientError`, `useTouchFriendlySize` and `useNotificationsStore` (from `@guebbit/vue-toolkit`).

## Notes
- A `static`-only language has no dynamic record behind it, so its row shows facts but no buttons.
- `active` never hides a row on this board. It only controls whether a visitor may select the language. The admin sees every row with the flag shown and toggles it from here.
- The switch-on, switch-off and delete buttons are shown only when the server's per-row `actions` allow them (delete is gated on `actions.delete`).
- The dialog's own save failures use toasts and the inline dialog error. Row-action failures use one alert above the board. This split is documented in `docs/understand/request-flow.md`.
- Deleting removes the language and everything translated into it. The API deletes an active language directly, so the confirm dialog is the only friction.
