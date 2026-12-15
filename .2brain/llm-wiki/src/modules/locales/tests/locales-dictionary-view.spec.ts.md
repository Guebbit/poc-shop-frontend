---
source: src/modules/locales/tests/locales-dictionary-view.spec.ts
source_sha256: 43b3a02bc00603a5af3e66b57fceb50598ea50cea04ef14d543cb4545d368767
context_sha256: 25dfb2098150c8c9e79b53df08379f7d5aefb9fede3ae3a7305a197966c100c6
generated_at: 2026-12-14T11:29:02.876714+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/locales-dictionary-view.spec.ts

## Purpose
Vitest component tests for the `LocalesDictionary` view (the dictionary board). They cover two behaviors. The first is how the board reacts when loading languages fails. The second is how the board interacts with the leave guard (the unsaved-text prompt shown when the user navigates away).

## Key elements
- **`wireModulesIntoCore()`**: called at import time, before anything else runs, to wire the modules into the core.
- **`guard`** (`vi.hoisted`): holds the `hasUnsaved`, `isSignedIn` and `commit` arguments that the board passes to `useLeaveGuard`. The mocked composable stores them here so tests can read them or call them.
- **`vi.mock('@/ui/composables/use-leave-guard.ts')`**: replaces `useLeaveGuard`. It captures its arguments in `guard` and returns a no-op `markSaved`.
- **`router`**: a memory-history router. It uses the real module routes from `collectModuleRoutes(enabledModules)` under `/:locale`, so links in the board resolve.
- **`beforeEach`**: creates a fresh Pinia, loads the `en` locale, then navigates to `/en/locales/dictionary`.
- **`describe('LocalesDictionary a failed load')`**:
  - When the first `fetchLanguages` call rejects and no language is held, the board shows `dictionary-load-failed`, not `dictionary-no-languages`. Clicking `dictionary-load-retry` reads again (2 calls). Once the retry succeeds with no languages, the board shows `dictionary-no-languages`.
  - When `capabilities` already holds a language and a later `fetchLanguages` rejects, neither the failed panel nor the empty panel appears. The test title says a toast is shown, but the test does not assert that.
- **`openBoard()`**: a helper that seeds one Italian language and mocks the store's fetch methods. These are `fetchApps`, `fetchLanguages`, `fetchAllEntries` (one entry, `generic.hello` = "Ciao"), `fetchApiDictionary` and `fetchBundledDictionary`. It spies on `editEntry`. It mounts the view attached to `document.body` so focus and blur behave as in a browser. It returns `{ edit, mounted }`, where `mounted` is a promise of the wrapper.
- **`describe('LocalesDictionary leave guard')`**:
  - `hasUnsaved` is false before typing and true after `setValue('Salve')`.
  - Calling `guard.commit()` with a focused, edited cell calls `editEntry('it', <app>, 'entry-1', 'Salve')` exactly once. `commit()` returns `false`, so nothing is left to ask about.
  - If `editEntry` rejects, `commit()` is called once and then flushed. A second `commit()` call returns `true`, so the guard still asks about the unsaved cell.

## Relationships
- **`src/modules/locales/views/LocalesDictionary.vue`**: the component under test. It is mounted with the router, Vuetify and i18n plugins, and the tests look it up through `data-test` selectors.
- **`src/modules/locales/store.ts`**: `useLocalesStore` is the store the view uses. The tests set `capabilities` directly and spy on `fetchLanguages`, `fetchApps`, `fetchAllEntries`, `fetchApiDictionary`, `fetchBundledDictionary` and `editEntry`. They also read `ownApp`.
- **`tests/support/unit/wire-modules.ts`**: supplies `wireModulesIntoCore`, which sets up module wiring before the router and `collectModuleRoutes` are used.
- Other imports: `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.

## Notes
- The tests that mount through `openBoard()` call `wrapper.unmount()` at the end. The failed-load tests mount without `attachTo` and never unmount.
- The `useLeaveGuard` mock is module-wide. `guard` is shared mutable state, and each mount overwrites it.
- In the failed-save test, the first `commit()` return value is ignored. Only the second call, after the rejection has settled, is asserted.
