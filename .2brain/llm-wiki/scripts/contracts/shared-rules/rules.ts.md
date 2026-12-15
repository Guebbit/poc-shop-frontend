---
source: scripts/contracts/shared-rules/rules.ts
generated_at: 2026-12-14T09:32:29.881743+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/shared-rules/rules.ts

## Purpose
Central registry of the frontend-owned rules files under `shared/rules/`. It defines the Zod schema for each YAML file and one row per file in `SHARED_RULES`, describing where the YAML lives, how it is validated, how its generated-constants document is derived, and what file gets generated. Adding a rule means adding one schema and one row. The schemas are also exported as JSON Schema so another frontend can validate the same files without Zod.

## Key elements
- `browserStorageSchema` / `BrowserStorageRules`: strict schema for `browser-storage.yaml` (shared and per-module). `items` is a record keyed by a camelCase id. Each item has `name`, `setter` (`frontend` | `library`), `kind` (`cookie` | `localStorage` | `sessionStorage`), `necessity` (`necessary` | `consent`) and `group` (from `STORAGE_GROUPS`). It also has an optional `when` (`analytics` | `faro`).
- `syncedCookiesSchema` / `SyncedCookies`: the slice of the backend's synced `contracts/cookies.yaml` this repo reads. Rows use `looseObject`, so new backend fields don't break the build. `setter`, `kind` and `necessity` are literals (`backend`, `cookie`, `necessary`).
- `staticPagesSchema`: non-empty list of lowercase page names, with no duplicates.
- `buildStaticPages(load, modulesWith)`: merges the shared pages with each module's `static-pages.yaml`, shell first, then modules by folder name. Throws if a page is declared twice.
- `copyTermsSchema`: per two-letter locale, a map from an avoided word to the word used instead. Each locale must list at least one term, and no term may be replaced by itself.
- `buildCopyTerms(load, modulesWith)`: merges the shared terms with per-module `copy-terms.yaml` files, per locale. Throws if a word repeats within a locale.
- `LoadRules`, `ModulesWith`: injected function types. `LoadRules` reads and validates a YAML by repo-relative path. `ModulesWith` lists the module folders that carry a given file.
- `SharedRule`: the row interface. Its fields are `source`, `schema`, optional `derive`, `inputs` and `generate` (a `GenerateSpec`).
- `SHARED_RULES`: the registry, keyed by `browser-storage`, `static-pages` and `copy-terms`. It is declared `as const satisfies Record<string, SharedRule>`.
  - `browser-storage` has its `generate.out` set to `src/infrastructure/browser-storage.generated.ts`, with exports `BROWSER_STORAGE_DATA` and `BROWSER_STORAGE_NAMES`.
  - `static-pages` has its `generate.out` set to `src/infrastructure/static-pages.generated.ts`, with export `STATIC_PAGE_NAMES`.
  - `copy-terms` has its `generate.out` set to `tests/support/copy-terms.generated.ts`, with export `COPY_TERMS`.
  - These `out` paths are the targets of the generator, not files read by this module; the generated files may not exist until the generator has run.

## Relationships
- `browser-storage.ts`: supplies `STORAGE_GROUPS`, which the schema uses for the `group` enum. It also supplies `buildBrowserStorage`, which the `browser-storage` row's `derive` calls. `derive` passes it the shared YAML, the per-module YAMLs keyed by module, and the synced cookies.
- `generate-spec.ts`: provides the `GenerateSpec` type used for each row's `generate` field.
- `generate-shared-rules.ts`: consumes `SHARED_RULES`. Per the module doc, it also exports each schema as JSON Schema.
- `tests/unit/scripts/contracts/shared-rules.spec.ts`: the unit spec for the shared-rules contract. It is a neighbor in the dependency graph.

## Notes
- `derive` is optional. It is used where the generated document needs more than the YAML alone: browser-storage needs the synced backend cookies, and the other two merge per-module fragments.
- The `inputs` lists use a `<module>` placeholder (e.g. `src/modules/<module>/static-pages.yaml`) rather than concrete paths.
- `syncedCookiesSchema` makes `necessity` a literal `necessary` on purpose. The frontend table has no word for the backend's `preference`, so a build that fails is how the mismatch is found.
- Module-level duplicates in static pages and copy terms are rejected whichever source declares them.
- See `docs/understand/shared-rules.md` for the broader explanation.
