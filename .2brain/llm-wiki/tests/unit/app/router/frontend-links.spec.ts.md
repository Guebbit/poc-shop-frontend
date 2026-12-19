---
source: tests/unit/app/router/frontend-links.spec.ts
source_sha256: 83220f6e75a85d736bd9af5b82c531fbd4abf04b26f6cba190ecf232e8a8d1cd
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:15:47.086929+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/frontend-links.spec.ts

## Purpose
A contract test that checks the backend's links into the frontend still resolve. The backend links to this app from mail and from its sitemap. This spec reads the parsed `frontend-links.yaml` contract (handed over by `sync:frontend`) and resolves each path against the real router. If a route is renamed, the test fails here instead of becoming a 404 in a reader's inbox. It is marked `// requires-module: account`.

## Key elements
- **`rules`**: the parsed YAML, with three parts: `links` (templates by kind), `staffPages` (staff screens that notice mails link to) and `staticPages` (sitemap paths).
- **`served`**: the set of module names from `enabledModules` (`@/modules`), which is the modules this build includes.
- **`OWNER`**: a table mapping link keys to the non-core module that owns their page. A key not in the table is treated as core and must always resolve, so a new link can't skip the check by being left out.
- **`isServed(key)`**: returns true if the key has no owner or its owner module is enabled. Rows for modules this build omits are skipped.
- **`resolvesToAPage(template)`**: replaces `{id}` and `{token}` placeholders with `x`, strips the fragment and query, and calls `router.resolve('/en/<path>')`. It passes only if the resolution matches at least one record and no matched record's path contains `catchAll`.
- **`describe('backend links resolve on the router')`**: three tests, covering `links`, `staffPages` and `staticPages`. Each requires a non-empty set of served rows. The staff test allows an empty list only if none of `notifications`, `tasks` or `shop-tasks` is served.
- **`SUMMARY_READERS`**: for each filtered staff summary path (for example `transfersDue`, `lowStock`, `returnsUndecided`), it lists the view file that reads the query, the text snippets that file must declare (query keys) and the values the filter must accept.
- **`describe('the staff summary paths open the filtered list')`**:
  - One test asserts that the served `staffPages` entries containing `?` match the served `SUMMARY_READERS` keys exactly, so a new summary row can't skip the check.
  - A `it.each` test reads the reader's source via `sourceOf`. It asserts that the source contains each declared snippet, that the path's query is non-empty and that it includes the expected values.
- **`sourceOf(file)`**: reads a file under `src/modules/`.

## Relationships
The spec has no dependency-graph neighbors. Its only code-level link is a dynamic import of the router (`@/app/router`) in a `beforeAll` with a 60s timeout, which pays for the module graph once. It also imports `enabledModules` from `@/modules`.

## Notes
- The guards are not under test. `router.resolve` never runs them, and the `vi.mock` stubs only cover what the router imports at load.
- The source checks are text-based (`toContain`). They are not behavioral tests of the list views.
- Failures use the `[kind, result]` `toEqual` pattern, so the failing key shows in the diff.
- Tests assume paths under the `/en` locale prefix and the process working directory at the repo root.
- Adding a backend link to a non-core module requires updating `OWNER`. Adding a staff summary path with a query requires updating `SUMMARY_READERS`.
