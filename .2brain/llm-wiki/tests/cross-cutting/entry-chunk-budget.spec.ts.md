---
source: tests/cross-cutting/entry-chunk-budget.spec.ts
generated_at: 2026-12-14T13:36:42.369503+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/entry-chunk-budget.spec.ts

## Purpose
A Vitest spec that runs a real production `vite build` into a temp directory and checks that the JavaScript a first-time visitor downloads stays within size budgets. It exists to stop heavy code, such as the generated `@api/schemas` Zod contract, from slipping back into the first-paint bundle. It also checks that development-only UI and text are absent from the production output.

## Key elements
- `ENTRY_CHUNK_BUDGET_BYTES` – raw budget for first-paint JS: 720 KiB.
- `GZIP_BUDGET_BYTES` – gzip budget: 307 KiB. It is the published 2026 target for a phone that is usable in 3 s.
- `ROOT` – repo root, resolved two levels above the file.
- `entryScriptPath(html)` – extracts the `src` of the `<script type="module">` tag from `index.html`. It throws if no tag is found.
- `firstPaintScripts(html)` – returns the entry script plus every `<link rel="modulepreload">` href. Together these are the JS set fetched before the app runs.
- `beforeAll` – creates a temp dir and runs the locally installed `vite` binary with `build --outDir <tmp>` and `NODE_ENV=production`. The timeout is 120 s. It then reads `index.html`.
- `afterAll` – deletes the temp dir.
- Tests:
  - **Raw budget** – sums the file sizes of the first-paint scripts and asserts they are within the raw budget.
  - **Gzip budget** – sums per-file `gzipSync` sizes at level 1, which matches nginx's default. It logs a `console.info` line with the stricter derived targets (2 s phone ≈175 KiB, 1 s desktop ≈110 KiB, 1 s phone ≈50 KiB). Only the 307 KiB limit fails the test.
  - **Schema chunk** – asserts that an `assets/schemas.zod-*.js` chunk exists, so the test fails if the split stops happening. It also asserts the chunk's name does not appear in `index.html`.
  - **Development panel** – asserts that no `DevelopmentPanel-*` asset exists and that no built asset contains the string `dev-panel`. A canary check confirms the `DevelopmentPanel.vue` source really contains that marker.
  - **Module development blocks** – gathers the text from each enabled module's `devBlocks`: the first line's text, plus any `detail()` output. It asserts that none of that text appears in any built `.js` file.

## Relationships
- Imports `enabledModules` from `@/modules` to collect the dev-block texts to search for.
- Runs the project's Vite build, so it depends on the Vite config and on the build output shape of `index.html` and the `assets` directory.

## Notes
- The build is forced to `NODE_ENV=production`. Vitest's `test` value would produce a dev build that inflates the output and hides production-only imports.
- The raw and gzip tests are both needed. The schema chunk is large raw (about 561 KiB) but small gzipped (about 42 KiB), so a gzip-only budget would let it in.
- The schema test inspects the HTML shell, not the entry chunk's source, because a dynamic `import()` in the entry is the intended lazy load.
- The dev-text test requires every collected text to be at least 12 characters, so short strings don't cause false matches. It reads only `.js` files, since source maps carry original source text.
- Measured sizes quoted in the header comment: 767 KB raw / 171 KB gzip before lazy loading, and 407 KB raw / 132 KB gzip after.
- The build runs the local `vite` binary directly rather than `npx`, so the unit-test suite does not depend on npm resolving or fetching anything.
