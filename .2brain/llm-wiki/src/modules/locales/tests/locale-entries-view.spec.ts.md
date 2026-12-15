---
source: src/modules/locales/tests/locale-entries-view.spec.ts
generated_at: 2026-12-14T11:28:35.127074+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/locale-entries-view.spec.ts

## Purpose
Vitest component spec for the `LocaleEntries` view (the locale entries screen). It covers two behaviors: how the screen reacts to a failed read, and how its inline value saves behave. The failed-read cases are an empty-state panel with Retry versus a toast when rows are already shown. The save cases are one write per row at a time, drafts kept only while they differ from the stored value, and no leftover drafts after a delete or a replace import.

## Key elements
- `wireModulesIntoCore()`: called at module load to wire the app modules into the core before anything mounts.
- `pageOf(count)`: builds a one-page list response with `count` generated `it` / `demo-fe` entries.
- `rowOf`, `pageWith`: build a single row and a page of given rows.
- `held<T>()`: wraps `Promise.withResolvers` so a test decides when a write resolves.
- `guard` (via `vi.hoisted`) and the mocked `useLeaveGuard`: capture the three arguments the screen passes to the leave guard (unsaved ref, signed-in check, commit step).
- Module mocks:
  - The dialog module (`useDialogStore`, imported as `@/ui/dialog.ts`): `confirm` always resolves `true`.
  - `refreshRunningLocale`: replaced with a resolving `vi.fn`.
  - `@api`: keeps the real exports but replaces the list, replace and delete calls plus `listLocales`, `listLocaleApps` and `getLocale` with mocks.
- `router`: a memory-history router that mounts `collectModuleRoutes(enabledModules)` under `/:locale`, so the screen's links resolve.
- `openEntries()`: navigates to `/en/locales/it`, mounts `LocaleEntries` with the router, vuetify and i18n plugins, and `RouterLink` stubbed, then flushes promises.
- `typeInto`, `typeWithoutLeaving`, `shown`, `savedAs`, `openThree`: helpers for typing into value fields (with or without blur), reading a field, building a saved row, and opening a three-row page (two `demo-fe` rows, one `other-app` row) with edits typed into all three.
- `describe('LocaleEntries failed load')`:
  - A failed first read shows `entries-load-failed`, not `entries-empty`.
  - Retry reads once more and lists the result.
  - A failed later read (after a changed text filter is submitted) keeps the existing rows and shows no failure panel.
- `describe('LocaleEntries inline saves')`:
  - A text typed back to the stored value while an earlier save is in flight is still written, after the first save resolves. The writes come out as `['Nuovo', 'Valore']`.
  - Deleting a row leaves no draft behind.
  - A nested `replace import` suite emits `import` from `EntriesImportDialog` with `mode: 'replace'`, and checks `replaceLocaleEntries` is called once. Only the visible start of this suite is documented here.

## Relationships
- `src/modules/locales/views/LocaleEntries.vue`: the component under test, mounted in `openEntries()`. Tests find it through `data-test` hooks such as `entry-value-field`, `entry-delete`, `entries-load-failed`, `entries-load-retry` and `entries-filter-text`.
- `tests/support/stub.ts`: imports `asStub`.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, called at the top of the file.

## Notes
- `beforeEach` clears mocks, creates a fresh Pinia, defaults `listLocaleEntries` to an empty page, and awaits `loadLocale('en')`.
- Tests are written as promise chains, returning the promise instead of using `async`/`await`.
- The text-filter change in the "later read fails" test matters because only a changed query triggers a new search on form submit.
