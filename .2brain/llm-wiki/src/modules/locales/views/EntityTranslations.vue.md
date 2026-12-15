---
source: src/modules/locales/views/EntityTranslations.vue
source_sha256: 7893f89be37d033e53727bd025e230242ae394aa16e19731fb3900f1c99babcf
context_sha256: 586eca6fee09fd43af2bc914e8bf5f881910c49766783dbd658ccc3801777f3b
generated_at: 2026-12-14T11:30:52.021822+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/views/EntityTranslations.vue

## Purpose
The generic translation screen for any `translatables`-registered entity (a note, a shop product, etc.). It reads and writes `GET`/`PATCH /translations/{entityType}/{id}` and shows one tab per language, with each field's default-language source text read-only beside it. Rows whose source text is out of date are flagged. Entry needs `translations.read` (the route's `meta.can`). Saving needs `translations.update`. The field set comes from the response's own `fields`, which is the registry's declared list for the entity type. It is not inferred from the fetched rows.

## Key elements
- **Component name block**: a plain `<script>` block sets `name: 'EntityTranslationsPage'` for devtools and `<KeepAlive>`. `<script setup>` can't declare a name.
- **Route-derived state**: `entityType` and `entityId` are computed from `route.params`.
- **Store refs**: `capabilities`, `fallbackLocale`, `loading` and `saving` (an alias of `savingEntityTranslations`) come from `useLocalesStore` via `storeToRefs`.
- **Fetched state**:
  - `rows`: the translation rows as last fetched.
  - `source`: the entity's default-language text.
  - `outdatedTags`: locales whose rows are flagged `outdated`.
  - `fieldNames`: the entity's translatable fields.
  - `originalTags`: locales that had a row on the last fetch.
- **`translatableLocales`**: the manifest's languages minus the fallback locale.
- **`drafts`**: a map of locale to a fields object, or to `null` for a tab marked for removal. This is the same three-way shape as the update request.
- **`openTags`**: the open tabs, fallback first, from `useTranslationTabOrder`.
- **`activeTab`**: the tab currently shown.
- **`snapshotOf` / `baseline` / `isDirty`**: an order-independent JSON snapshot of the drafts. `isDirty` compares it with the snapshot taken at the last load.
- **`useLeaveGuard(isDirty, () => session.isAuth)`**: warns before unsaved drafts are lost to a navigation.
- **`load()`**: fetches the language manifest and the entity's translations together, then rebuilds all the state above and re-baselines. Failures show as toasts through `notifyErrorMessages`. A `watch` on `[entityType, entityId]` with `immediate: true` calls it on mount and on route change.
- **`handleAddLocale(tag)`**: opens a tab. It restores that locale's fetched row if one exists. Otherwise every known field starts blank.
- **`handleRemoveLocale(tag)`**: closes a tab. A locale that had a row on the last fetch gets `null`. A tab opened only this session is dropped. If the active tab was closed, focus moves to the first open tab.
- **`handleSave()`**: converts the drafts with `toUpdateEntityTranslationsBody`, calls `localesStore.saveEntityTranslations`, shows a success toast and reloads. On failure, `handleStaleSave` runs first and `reportSaveError` handles anything it doesn't.
- **Save error state**: `useBlockingError` provides `saveError`, `reportSaveError`, `warnSaveError` and `clearSaveError`. The error blocks the save button in place instead of going to the toast queue.
- **Stale handling**: `useStaleRecord` provides `isStale`, `handleStaleSave` and `reloadLatest`. A 412 response means the entity was edited after the screen loaded. "Reload latest" discards the drafts, refetches, and refreshes the `ETag` the next save sends.
- **Template**: a back button to `LocalesList` and an `entityType / id` subject label. Below them is a `v-card` holding `TranslationTabs`, bound to `activeTab`, `translatableLocales` and `openTags`, and emitting `add` and `remove`. The rest of the template is not shown here.

## Relationships
- **`src/modules/locales/store.ts`**: `useLocalesStore` supplies `fetchLanguages`, `fetchEntityTranslations`, `saveEntityTranslations` and the `capabilities`, `fallbackLocale`, `loading` and `savingEntityTranslations` state.
- **`src/modules/locales/domain/index.ts`**: `toUpdateEntityTranslationsBody` builds the PATCH body. Per the file, it turns blank fields into `null`.
- **`src/modules/locales/domain/translation-drafts.ts`**: a sibling in the same domain folder. The visible code doesn't import it directly.
- **`src/infrastructure/utils/logger.ts`**: it is a graph neighbor, but the visible portion of this file doesn't use it.
- **Tests**: `src/modules/locales/tests/entity-translations-leave-guard.spec.ts` and `src/modules/locales/tests/entity-translations-stale.spec.ts` cover the leave-guard and the stale-save (412) behavior.
- **Other helpers it imports** (not graph neighbors): `useLeaveGuard`, `useTranslationTabOrder`, `useBlockingError`, `useStaleRecord`, `notifyErrorMessages`, `useSessionStore`, `routerLinkI18n`, `TranslationTabs` and `InlineErrorAlert`.

## Notes
- A blank field is sent as `null` (clear it). An empty string would be a 422 from the API, and omitting the key would keep the stored value.
- The manifest is refetched on every `load()`, not cached, because the signed-in user decides whether draft (inactive) languages appear.
- There is no `markSaved` on the leave guard. A successful save reloads in place, which re-baselines the drafts.
- The page's own load errors are toasts (ambient). Save errors block the button in place. See `docs/understand/request-flow.md`.
- `source` and `outdatedTags` are populated in `load()`. Their display lives in the part of the template not shown here.
