---
source: scripts/tailwind-build.ts
source_sha256: a6cfba79a8f8b8f07c7dd74cbe972c771e4c634f80c2aaad40ab1e2e43b01578
context_sha256: b72b9efd87c63d9934ab3ccf0585d4a367966fc31262b6df67ce416c36bbb0c1
generated_at: 2026-12-14T09:47:57.470362+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/tailwind-build.ts

## Purpose
Builds Tailwind classes from `src/styles/main.css` the way Vite would, but without Vite. It compiles the entry stylesheet once using Tailwind v4's public `compile()` API, then turns any list of candidate class names into the CSS Tailwind generates for them. A candidate Tailwind doesn't recognize produces no output.

## Key elements
- `tailwindBuilder()` (exported, async): reads `MAIN_CSS` under `ROOT`, calls `compile()` with `base` set to the entry's directory, and returns a function `(candidates: string[]) => string`. That function calls `compiler.build(candidates)` and returns the generated CSS text.
- `loadStylesheet` callback (inside `tailwindBuilder`): resolves each `@import` id (e.g. `tailwindcss/utilities.css`) from the repo's `node_modules` via `requireFromRoot.resolve(id, { paths: [base] })`. It returns the resolved `path`, its directory as `base`, and the file `content`.
- `requireFromRoot` (module-private): a `createRequire` anchored at the `package.json` in the `ROOT` directory, used for that resolution.

## Relationships
- Imports `MAIN_CSS` and `ROOT` from `scripts/css-sources.ts`, which supply the entry stylesheet path and the repo root.
- The other listed neighbors (`scripts/audit/css-invasive/scan.ts`, `tests/cross-cutting/utility-collisions.spec.ts`, `tests/support/e2e/layout-checks.ts`) are related through the dependency graph. This file doesn't reference them, and its content doesn't show how they use it. Presumably they call `tailwindBuilder` to get Tailwind's generated CSS.

## Notes
- The stylesheet is compiled once per `tailwindBuilder()` call. The returned function can be reused for many candidate lists.
- `loadStylesheet` resolves from `node_modules` through Node's `require` resolution. It doesn't use Vite's resolver, so Vite-specific plugins or aliases are not applied.
- `MAIN_CSS` is joined to `ROOT`, so it is a repo-relative path.
