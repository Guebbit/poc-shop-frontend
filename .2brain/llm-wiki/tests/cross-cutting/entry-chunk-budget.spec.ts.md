---
source: tests/cross-cutting/entry-chunk-budget.spec.ts
source_sha256: 5bea2651f8cf3af23b06a4ea2b66938969244a77643e3b12aded48b42b290894
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:00:45.805820+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/entry-chunk-budget.spec.ts

## Purpose
A Vitest spec that runs a real production `vite build` into a temp directory and checks what ships in the first paint. The first paint is the entry script plus every `<link rel="modulepreload">` in `index.html`. It guards against large dependencies, such as the generated `@api/schemas` Zod contract, creeping back into the eagerly loaded JS. Before the schemas were lazy-loaded, the entry weighed 767 KB raw / 171 KB gzip. The post-fix figure is 407 KB raw / 132 KB gzip.

## Key elements
- `ENTRY_CHUNK_BUDGET_BYTES` – raw budget for the summed first-paint JS (720 KiB).
- `GZIP_BUDGET_BYTES` – gzip budget (307 KiB), taken from the published 2026 phone-in-3-seconds target.
- `ROOT` – repo root, resolved two levels above this file.
- `entryScriptPath(html)` – extracts the `src` of the `<script type="module">` tag. It throws if none is found.
- `firstPaintScripts(html)` – returns the entry script plus all modulepreload hrefs.
- `beforeAll` – creates a temp dir and runs the locally installed `vite` binary with `build --outDir <tmp>` and `NODE_ENV=production`, then reads `index.html`. Its timeout is 120 s.
- `afterAll` – removes the temp dir.
- Tests:
  - **Raw budget** – sums `statSync` sizes of the first-paint scripts against the raw budget.
  - **Gzip budget** – gzips each file at level 1 (the nginx default, since the nginx config sets no `gzip_comp_level`) and sums the sizes against the gzip budget. It also logs a `console.info` line with derived stricter targets (2 s phone ≈175 KiB, 1 s desktop ≈110 KiB, 1 s phone ≈50 KiB). Those targets are suggestions and never fail the test.
  - **Schema chunk** – asserts a `schemas.zod-*.js` chunk exists, so a silently dropped split fails closed. It also asserts `index.html` does not reference that chunk.
  - **Dev panel** – asserts no `DevelopmentPanel-*` chunk exists and no built asset contains the string `dev-panel`. A canary check confirms the `DevelopmentPanel.vue` source really contains that string.
  - **Module dev blocks** – collects text from each `enabledModules` entry's `devBlocks`: the first line's `text` plus any `detail()` output. It asserts none of that text appears in any built `.js` file. Canaries require the list to be non-empty and every string to be at least 12 characters.

## Relationships
- Imports `enabledModules` from `@/modules` to find development-block text to look for in the bundle.
- Depends on the project's Vite build config and the locally installed `vite` binary.
- No graph neighbors.

## Notes
- Two budgets exist because they catch different regressions. The schema chunk is about 561 KiB raw but only about 42 KiB compressed, so a gzip-only budget would let it through.
- The build must be forced to `NODE_ENV=production`. Vitest sets `test`, which would produce a dev build. A dev build inflates the first paint and hides production-only imports.
- The build uses the local `vite` binary directly instead of `npx`, so the unit suite doesn't depend on npm resolving or fetching anything.
- The dev-block check reads `.js` files only, because source maps carry original source text.
- The schema test checks the HTML shell, not the entry chunk's text. A dynamic `import()` inside the entry is the intended lazy load.
- The build adds a few seconds to the suite. It uses a scratch output directory so it never touches a developer's `dist/`.
