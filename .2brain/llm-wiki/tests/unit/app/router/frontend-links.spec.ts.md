---
source: tests/unit/app/router/frontend-links.spec.ts
<<<<<<< HEAD
source_sha256: 83220f6e75a85d736bd9af5b82c531fbd4abf04b26f6cba190ecf232e8a8d1cd
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:39:57.843128+00:00
=======
generated_at: 2026-12-19T06:34:24.619427+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/frontend-links.spec.ts

## Purpose
<<<<<<< HEAD
A Vitest contract test that checks every frontend path the backend links to (in mail and in its sitemap) against the real router. The paths come from `contracts/frontend-links.yaml`, handed over by `sync:frontend`. A renamed route fails here instead of becoming a 404 in a reader's inbox. The file is marked `// requires-module: account`.

## Key elements
- **`vi.mock` stubs**: stub `src/app/guards/authentications.ts` (`tryRestoreAuth`, `enforceRouteAccess`) and `src/infrastructure/observability/store.ts` (`useObservabilityStore`). Guards are not under test, because `resolve` never runs them. The stubs exist because importing the router loads these two modules, and `router.spec.ts` stubs them the same way.
- **`rules`**: the parsed YAML, with `links`, `staffPages` and `staticPages`.
- **`served`**: the set of module names from `enabledModules` (`@/modules`).
- **`OWNER`**: maps a link key to the non-core module that owns its page. A key missing from the table is treated as core and must resolve, so a new link can't skip the check by being left off.
- **`isServed(key)`**: true if the key has no owner or its owner module is enabled in this build. Rows for modules the build left out are skipped.
- **`beforeAll`**: imports `@/app/router` once, with a 60s timeout, so the module graph load stays outside any test's budget.
- **`resolvesToAPage(template)`**:
  - Replaces `{id}` and `{token}` placeholders with `x` and drops the fragment and query.
  - Resolves `/en/<path>` with `router.resolve`.
  - Returns true only if there are matched records and none has a `catchAll` path.
- **`describe('backend links resolve on the router')`**: three tests covering `links`, `staffPages` and `staticPages`.
  - Each test checks that the served set is non-empty.
  - The staff pages test allows an empty list when none of `notifications`, `tasks` or `shop-tasks` is served.
  - Failures report as `[key, result]` pairs.
- **`sourceOf(file)`**: reads a file under `src/modules/`.
- **`SUMMARY_READERS`**: for each filtered staff summary path, the list view or component that reads it, the text that must appear in it (`declares`), and the query values the path must set (`accepts`).
- **`describe('the staff summary paths open the filtered list')`**:
  - The first test checks that the sorted set of `staffPages` entries containing `?` (served ones) equals the sorted `SUMMARY_READERS` keys, so a new summary row can't skip the check.
  - The `it.each` tests read the view source and assert it contains each `declares` string. They also assert the path's query values include each `accepts` value.

## Relationships
No graph neighbors. It runs against the real router and module list via `@/app/router` and `@/modules`, and it reads the contract YAML and the `src/modules/*` view sources from disk.

## Notes
- Paths are resolved under the `/en/` locale prefix.
- The summary-reader checks are source-text matches (`toContain`), not renders. They are brittle to reformatting of the declared strings in the view files.
- Adding a link to the contract YAML for a non-core module requires an `OWNER` entry. A new filtered staff path requires a `SUMMARY_READERS` entry.
- File paths are read relative to `process.cwd()`, so tests must run from the repo root.
=======
A Vitest contract test that checks every frontend path the backend links to (from mail and from its sitemap) against the real router. The paths come from `contracts/frontend-links.yaml`, which `sync:frontend` hands over. If a route is renamed, the test fails here instead of showing up as a 404 in a reader's inbox. The file is marked `// requires-module: account, users`.

## Key elements
- **`rules`**: the parsed `contracts/frontend-links.yaml`, read from `process.cwd()/contracts` with `yaml`. It has three parts: `links` (kind → template), `staffPages` (kind → template) and `staticPages` (a list of paths).
- **`vi.mock` stubs**: two stubs replace modules the router imports at load time.
  - `src/app/guards/authentications.ts` (imported as `@/app/guards/authentications.ts`) exports `tryRestoreAuth` and `enforceRouteAccess`.
  - `src/infrastructure/observability/store.ts` (imported as `@/infrastructure/observability/store.ts`) exports `useObservabilityStore`, whose `captureException` is a mock.
  - Guards are not under test, because `resolve` never runs them.
- **`beforeAll`**: dynamically imports `@/app/router` once, with a 60 s timeout, so the module graph load stays outside each test's budget.
- **`resolvesToAPage(template)`**: replaces `{id}` and `{token}` placeholders with `x` and drops everything after the first `#` or `?`. It then calls `router.resolve('/en/<path>')`, or `/en` if the path is empty. It returns true only if at least one record matched and no matched record's path contains `catchAll`.
- **Three tests** in `describe('backend links resolve on the router')`. Each asserts its list is non-empty, then checks every entry resolves:
  - every `links` template;
  - every `staffPages` template (the staff screens a notice mail links to);
  - every `staticPages` sitemap path.

## Relationships
- It imports `@/app/router` and exercises its `resolve` against the real route table.
- It stubs the guards module and the observability store listed above.

## Notes
- Every path is resolved under the `/en` locale prefix.
- Assertions compare `[name, boolean]` to `[name, true]`, so a failure names the offending kind or page.
- Only path existence is checked. Fragments, queries, guards and access rules are not.
- The test relies on the router's catch-all record having `catchAll` in its path.
- Its comments say the stubbing and warm-up approach follows the one used in `router-core.spec.ts`.
>>>>>>> core
