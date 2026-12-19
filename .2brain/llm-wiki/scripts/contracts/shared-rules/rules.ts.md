---
source: scripts/contracts/shared-rules/rules.ts
source_sha256: 660173dbf9b6625fb77f3571113a64a930429ffb0c01f2a233a96c4448da5533
context_sha256: 02d309ad2402ab29ffe553bccc37f0f86cf7816d058056f47af231519ea0561a
generated_at: 2026-12-19T10:48:46.029784+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/shared-rules/rules.ts

## Purpose
Single registry of every frontend-owned rules YAML under `shared/rules/`. Each file gets a Zod schema, and each has one row in `SHARED_RULES` that says how to validate it and what generated TypeScript it produces. Adding a rule means adding one schema and one row. The schemas are also exported as JSON Schema by `generate-shared-rules.ts`, so other frontends can validate the same files without Zod.

## Key elements
- **`browserStorageSchema` / `BrowserStorageRules`**: shape of `browser-storage.yaml`, both the shared file and each module's own copy. It holds an `items` record keyed by camelCase id. Each item has these fields:
  - `name`
  - `setter` (`frontend` or `library`)
  - `kind` (`cookie`, `localStorage` or `sessionStorage`)
  - `necessity` (`necessary` or `consent`)
  - `group`, one of `STORAGE_GROUPS`
  - optional `when` (`analytics` or `faro`)
- **`syncedCookiesSchema` / `SyncedCookies`**: the slice of the backend's synced `contracts/cookies.yaml` that this repo reads. Rows use `looseObject`, so new backend fields don't break the build. `setter`, `kind` and `necessity` are literals (`backend`, `cookie`, `necessary`).
- **`staticPagesSchema`**: a non-empty array of lowercase-letter page names, with duplicates rejected.
- **`buildStaticPages(load, modulesWith)`**: merges the shell's pages with each module's `static-pages.yaml`, in link order (shell first, then modules by folder name). It throws if a page is declared twice.
- **`copyTermsSchema`**: per two-letter locale, a map from an avoided word to the word used instead. Each locale must list at least one term, and no term may map to itself.
- **`buildCopyTerms(load, modulesWith)`**: merges shared and module `copy-terms.yaml` files per locale. It throws if the same word is declared twice in a locale.
- **`LoadRules`, `ModulesWith`**: injected types. `LoadRules` reads and validates a YAML by repo-relative path. `ModulesWith` lists the module folders that carry a given file.
- **`SharedRule`**: the interface for a registry row. Its fields:
  - `source`
  - `schema`
  - optional `derive`
  - `inputs`
  - `generate` (a `GenerateSpec`)
- **`SHARED_RULES`**: the registry, with entries `browser-storage`, `static-pages` and `copy-terms`. It is declared `as const satisfies Record<string, SharedRule>`.

## Relationships
- `generate-shared-rules.ts` consumes `SHARED_RULES`. Its JSON Schema export is based on each row's `schema`. Its generation step presumably also uses `derive`, `inputs` and `generate`, but only the JSON Schema export is stated in this file.
- `browser-storage.ts` provides `STORAGE_GROUPS`, which backs the `group` enum, and `buildBrowserStorage`. The `browser-storage` row's `derive` calls `buildBrowserStorage` with the shared YAML, a per-module map of YAMLs and the synced cookies.
- `generate-spec.ts` provides the `GenerateSpec` type, imported as a type only, which describes each row's `generate` output.
- `tests/unit/scripts/contracts/shared-rules.spec.ts` is the related unit spec.

## Notes
- Each row's `generate.out` names the file it writes, and `generate.exports` lists its exports:
  - `browser-storage` exports `BROWSER_STORAGE_DATA` and `BROWSER_STORAGE_NAMES`.
  - `static-pages` exports `STATIC_PAGE_NAMES`.
  - `copy-terms` exports `COPY_TERMS`.
- The output paths are given as `out` values in the file: two under `src/infrastructure/` (for browser storage and static pages) and one under `tests/support/` (for copy terms). Each is a `*.generated.ts` file, so it is produced by the generator rather than written by hand.
- `necessity` in the synced cookies schema is a literal `necessary`, so a backend `preference` cookie fails the build on purpose.
- Duplicate checks run across all sources, shared and module, after merging.
- Map keys such as storage item ids are camelCase because they double as translation keys.
- `SharedRule.source` is the frontend-owned YAML. `inputs` lists every file the generated output is built from, including per-module paths written as `src/modules/<module>/...`. The generated file's header names these.
