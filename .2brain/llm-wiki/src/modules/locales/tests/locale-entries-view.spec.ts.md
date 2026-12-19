---
source: src/modules/locales/tests/locale-entries-view.spec.ts
generated_at: 2026-12-19T11:28:10.233690+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/locale-entries-view.spec.ts

## Purpose
Vitest spec for the `LocaleEntries` view, the locale entries screen. It covers two areas. The first is how the screen behaves when a read fails. The second is its inline value saves: one write per row at a time, drafts kept only while they differ from the stored value, and no leftover drafts after a delete or a replace import.

## Key elements
- **`wireModulesIntoCore()`**: called at import time to wire the app modules into the core.
- **`pageOf(count)`**: builds a resolved page of `count` generated entries (locale `it`, app `demo-fe`, key `generic.key-N`, value `Valore`).
- **`rowOf` / `pageWith` / `savedAs`**: build a single row, a page of given rows, and the server's reply to a write.
- **`held<T>()`**: wraps `Promise.withResolvers`, so a write answers only when the test resolves it.
- **`guard` + mocked `useLeaveGuard`**: captures the `hasUnsaved`, `isSignedIn` and `commit` arguments the screen passes to the leave guard. `markSaved` is a no-op.
- **Module mocks**:
  - `src/ui/dialog.ts` (imported as `@/ui/dialog.ts`) always answers the delete confirmation with yes.
  - `refreshRunningLocale` is a `vi.fn` that resolves.
  - `@api` keeps the original exports but replaces the locale entry functions and locale/app listing functions with mocks.
- **`router`**: a memory-history router with `/:locale` and the real module routes from `collectModuleRoutes(enabledModules)`, so links resolve.
- **`openEntries()`**: pushes `/en/locales/it`, mounts `LocaleEntries` with the router, vuetify and i18n plugins and `RouterLink` stubbed, then flushes promises.
- **`typeInto`, `typeWithoutLeaving`, `shown`**: helpers that type into a value field (with or without blur) and read what a field shows.
- **`openThree()`**: opens three rows (two in `demo-fe`, one in `other-app`) with unsaved drafts typed into all of them. It also mocks `replaceLocaleEntries` to resolve.
- **`describe('LocaleEntries failed load')`**:
  - A failed first read shows `entries-load-failed`, not `entries-empty`.
  - Retry reads again and lists the result.
  - A failed later read (a changed text filter, then submit) keeps the existing rows and shows no failure panel. The test title says the toast reports it.
- **`describe('LocaleEntries inline saves')`**:
  - A text typed back to the stored value while a newer save is in flight is still written after it. The calls come out in order `['Nuovo', 'Valore']`.
  - Deleting a row leaves no draft behind.
  - A nested `a replace import` block starts with a test that a replace import drops the drafts of the rows it removed, and only those of its own app. It does this by emitting `import` from `EntriesImportDialog`. The file is shown only partway through this block.

## Relationships
- Mounts `src/modules/locales/views/LocaleEntries.vue`. The tests find elements by `data-test` attributes such as `entries-load-failed`, `entries-load-retry`, `entry-value-field`, `entry-delete` and `entries-filter-text`, and by the `EntriesImportDialog` component name.
- Imports `asStub` from `tests/support/stub.ts`.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` before the mocks and router are set up.

## Notes
- Each test starts with `vi.clearAllMocks()`, a fresh Pinia, a default empty list from `listLocaleEntries`, and `loadLocale('en')`.
- The test for a failed later read relies on a changed text filter, because only a changed query makes the submit search again.
