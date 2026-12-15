---
source: tests/cross-cutting/registry.spec.ts
source_sha256: 68157d7115c7a01692ffd380e7dbe5a074ea8c603a19700f1e3bd823aa2b4c19
context_sha256: 872fa5e80f9cfa9871c7039b093ee09c44c59452890c7bc0ed00a6584aff1878
generated_at: 2026-12-14T13:40:00.367570+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/registry.spec.ts

## Purpose
A Vitest spec that checks invariants every enabled module must satisfy, by iterating the module registry and never naming a specific domain. Removing a module (e.g. `products`) leaves the spec passing, with one fewer module tested. It targets silent failures: navigation entries pointing at nonexistent routes, and translation keys that collide across modules, which nothing else would catch.

## Key elements
- `routeNamesOf(routes)`: recursively collects every string route `name` in a `RouteRecordRaw` tree, children included.
- `moduleCases`: one `[name, module]` pair per entry in `enabledModules`, fed to `describe.each`.
- Sanity test: asserts at least one module is enabled, so the sweeps are not vacuously true.
- Per-module tests (`describe.each(moduleCases)`):
  - Every `navigation` entry's `name` is a route the module declares.
  - Every navigation entry has a numeric `order`.
  - Every navigation entry has an `icon`.
  - Every entry's `section` is `undefined` (read as `main`) or one of `NAVIGATION_SECTIONS`.
  - Every declared route has a string `name`.
- `CO_OWNED_NAMESPACES`: the namespaces several modules may legitimately contribute to (`navigation`, `task-kind`, `task-category`, `task-link`, `audit-flag`, `figure`, `permission-subject`, `consultation`, `browser-storage`, `static-pages`).
- `localeCodes`: the deduplicated set of locale codes shipped by any enabled module.
- `dictionariesFor(locale)`: loads the shared `@/locales/<locale>.json` (owner `<shared>`) plus each module's lazy locale loader, labelled by owner.
- `clashesIn(entries)`: maps each key to its owners and keeps only keys declared more than once.
- `entriesOf(dictionary, namespace)`: lists the entries a dictionary claims in a namespace. For `browser-storage`, notes are listed as-is and `rows` items as `rows.<item>`.
- Per-locale tests (`describe.each(localeCodes)`):
  - Every non-co-owned top-level namespace has exactly one owner.
  - For each co-owned namespace, every entry inside it has exactly one owner.
  - Every module that ships any locale ships this one.

## Relationships
- Imports `NAVIGATION_SECTIONS` from `src/kernel/registry.ts` and checks each navigation entry's `section` against it.
- Reads `enabledModules` from `@/modules`, and the `TranslationDictionaries` type from `@/i18n`.
- Loads the shared locale JSON files from `@/locales`.

## Notes
- Dictionaries are deep-merged at boot in registration order. A duplicate top-level key silently overwrites the earlier one and the page shows raw keys, so this spec stands in for namespacing every key under its module.
- Adding a new co-owned namespace means adding it to `CO_OWNED_NAMESPACES`. Otherwise sharing it is reported as a clash.
- The collision assertions use `toEqual({})` on a key → owners map, so a failure names the key and the modules involved.
- The locale-coverage test only checks modules that ship at least one locale. A module with no `locales` is not flagged.
