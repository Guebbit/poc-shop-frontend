---
source: scripts/css-sources.ts
source_sha256: 698d710939fc2a8d68169d3e5e82dc92b05efc1c8785caef974fcaf51016cf5e
context_sha256: 08238a8328ebb3e38c43bb1846e6053e637d3b1f8c4563909b25a6f5fbacde5f
generated_at: 2026-12-19T10:48:53.067169+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/css-sources.ts

## Purpose
Collects all of the app's CSS into one list of sources for the stylesheet specs and the CSS audit. The CSS lives in three places: `src/styles/main.css`, every SFC `<style>` block under `src/` (test folders excluded), and the inline splash `<style>` in `index.html`. Each source records the file line its CSS starts on, so a PostCSS node line maps back to a line in the real file.

## Key elements
- `ROOT`: `process.cwd()`. Specs and scripts are expected to run from the repo root.
- `MAIN_CSS`: the path `src/styles/main.css`, the app's only global stylesheet (the Tailwind entry).
- `CssSource`: the shape of one CSS piece. Fields are `file` (relative to the repo root), `css`, `firstLine`, `scoped` (an SFC `<style scoped>` block) and `sfc` (any SFC `<style>` block).
- `vueFiles(directory = 'src')`: recursively lists `.vue` files relative to the repo root. It skips any directory named `tests`.
- `readRoot(file)`: reads a repo-root-relative file as UTF-8.
- `cssSources()`: returns `main.css` first (`firstLine` 1), then every SFC style block. SFC blocks are parsed with `vue/compiler-sfc`, and `firstLine` comes from `style.loc.start.line`.
- `documentCssSources()`: extracts the inline `<style>` blocks of `index.html` with a regex. It computes `firstLine` by counting newlines before the match. `index.html` is not covered by `cssSources()`.
- `insideTheme(node)`: walks up the PostCSS parents and returns `true` if the node is inside an `@theme` at-rule (plain or `inline`).

## Relationships
Its neighbors are consumers. This file is a shared helper and imports only Node built-ins, `postcss` types and `vue/compiler-sfc`.
- `scripts/audit/css-invasive/scan.ts` and `scripts/tailwind-build.ts` are scripts that sit in the dependency graph beside it.
- `tests/cross-cutting/css-guidelines.spec.ts`, `css-invasiveness.spec.ts`, `design-md-tokens.spec.ts`, `design-tokens.spec.ts` and `utility-collisions.spec.ts` are the stylesheet specs the header comment refers to.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is also linked to it in the graph.

## Notes
- `cssSources()` leaves out `index.html`. Use `documentCssSources()` for the splash CSS.
- `documentCssSources()` uses a regex, not an HTML parser. Its `firstLine` is the line of the `<style>` tag, not the line after it.
- `vueFiles` excludes only directories named exactly `tests`.
- `insideTheme` checks `'name' in node` because PostCSS types `parent` as a plain container, and only an `AtRule` has a `name`.
