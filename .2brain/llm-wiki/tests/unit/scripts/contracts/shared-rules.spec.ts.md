---
source: tests/unit/scripts/contracts/shared-rules.spec.ts
source_sha256: 11f1b84d933320849433dbdbfbdef3282bfd2ed0b128125cd6b3e3fe868b03f4
context_sha256: b2c426ce44677c0b4ceb2afe0b324c0ffdfc81184264d83482b7f67afcdd5681
generated_at: 2026-12-14T14:57:47.075501+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/contracts/shared-rules.spec.ts

## Purpose
Unit tests for the frontend's shared-rules registry (`scripts/contracts/shared-rules/*`). They check that every committed YAML under `shared/rules/` satisfies its schema. They also check that the merge builders reject each way shell, module and backend declarations can conflict.

## Key elements
- **`load`**: a `LoadRules` that reads and parses a real repo YAML file and runs it through the given schema, the same way `generate-shared-rules.ts` does.
- **`reading(files)`**: builds a fake `LoadRules` from an in-memory map of repo-relative path to parsed YAML. Data still goes through the real schema.
- **`describe('the registry')`**: covers `SHARED_RULES`.
  - Each rule's committed YAML parses against its schema.
  - The registry holds exactly `browser-storage`, `copy-terms` and `static-pages`.
  - Each rule has a distinct `generate.out`.
- **`describe('the copy-terms schema')`**: `copyTermsSchema` rejects an empty locale, a term replaced by itself, a non-plain (capitalised) word and a malformed locale key (`english`). It accepts multi-word terms such as `'log in'`.
- **`describe('buildStaticPages')`**:
  - Output is the shell's pages followed by each module's, in the order `modulesWith` returns them.
  - `SHARED_RULES['static-pages'].derive` delegates to it.
  - With no fragments, the result is the shared file alone.
  - It asks `modulesWith` only for `static-pages.yaml`.
  - A page declared twice throws `static-pages: <page> is declared twice`, whether the duplicate is between shell and module or between two modules.
  - Fragments with empty pages, capitalised pages or extra keys are rejected.
- **`describe('buildCopyTerms')`**:
  - It merges shared and module terms per locale and preserves key order.
  - `SHARED_RULES['copy-terms'].derive` delegates to it.
  - It asks only for `copy-terms.yaml`.
  - A duplicate word in the same locale throws `copy-terms: <locale> "<word>" is declared twice`.
  - Malformed fragments are rejected.
- **`cookie()` / `stored()`**: fixture factories for a backend cookie row and a frontend `localStorage` row (with a `group`).
- **`describe('buildBrowserStorage')`**:
  - Uses `shell`, `modules` and `synced` fixtures.
  - Items come out grouped in order, and within a group the order is backend, then shell, then each module.
  - Each item's `owner` is `backend`, `shell` or the module name.
  - A module's rows are dropped when the module is absent.
  - A backend cookie with no placement is still included.
  - It throws `/session is also a backend cookie/` when an own row reuses a backend id.
  - It throws when a module redeclares a shell row, naming both.
  - Further cases follow, but the visible portion of the file ends there.

## Relationships
- Imports `buildBrowserStorage` from `scripts/contracts/shared-rules/browser-storage.ts`.
- Imports `SHARED_RULES`, the schemas (`browserStorageSchema`, `copyTermsSchema`, `syncedCookiesSchema`), `buildCopyTerms`, `buildStaticPages` and the `LoadRules` type from `scripts/contracts/shared-rules/rules.ts`.
- Reads the real YAML files at each rule's `source` path.
- `src/modules/cart/composables/use-line-quantity.ts` and `tests/unit/scripts/e2e/device-session.spec.ts` appear as graph neighbors. The visible part of this file has no direct interaction with either.

## Notes
- Module fragments are faked as `src/modules/<name>/<rule>.yaml`, and the `modulesWith` callback is injected as a plain function. The tests never touch the real module tree.
- Because `reading` still applies the real schemas, a schema regression shows up in the builder tests too.
