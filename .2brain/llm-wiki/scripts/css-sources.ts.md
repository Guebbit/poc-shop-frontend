---
source: scripts/css-sources.ts
source_sha256: 698d710939fc2a8d68169d3e5e82dc92b05efc1c8785caef974fcaf51016cf5e
context_sha256: 14af33be60c2549334ddb75dd840ea424b123cc1ca21b00608a8a7968b989c20
generated_at: 2026-12-14T09:32:47.109097+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/css-sources.ts

## Purpose
Collects every piece of CSS the app ships with into a uniform list of `CssSource` records, for the stylesheet specs and the CSS audit. The sources are `src/styles/main.css`, each SFC `<style>` block under `src/` (test folders excluded), and the splash `<style>` in `index.html`. Each source records the file line its CSS starts on, so a PostCSS node line maps back to a line of the real file.

## Key elements
- `ROOT` — the repo root, taken from `process.cwd()`. Specs and scripts must run from it.
- `MAIN_CSS` — the path `src/styles/main.css`, the Tailwind entry stylesheet and the app's one global stylesheet.
- `CssSource` — interface with `file` (relative to the repo root), `css`, `firstLine`, `scoped` (SFC `<style scoped>`) and `sfc` (any SFC `<style>`).
- `vueFiles(directory = 'src')` — recursively lists `.vue` files, skipping any directory named `tests`.
- `readRoot(file)` — reads a repo-relative file as UTF-8.
- `cssSources()` — returns `main.css` first, then every SFC style block. Each block is parsed with `vue/compiler-sfc` and tagged with `style.loc.start.line`.
- `documentCssSources()` — extracts the inline `<style>` blocks of `index.html` with a regex. It sets `scoped` and `sfc` to false.
- `insideTheme(node)` — walks up a PostCSS node's parents and returns `true` if one is an `@theme` at-rule, plain or `inline`.

## Relationships
The listed neighbors are the stylesheet specs (`css-guidelines`, `css-invasiveness`, `design-md-tokens`, `design-tokens`, `utility-collisions`), the audit's `scripts/audit/css-invasive/scan.ts`, and `scripts/tailwind-build.ts`. Per the module doc, the specs and the audit use this module to collect CSS. The file imports only Node built-ins, `postcss` (types only) and `vue/compiler-sfc`. Nothing in this file shows how each neighbor uses it, or which exports each one imports.

## Notes
- `cssSources()` does not include `index.html`. Callers that need the splash CSS must also call `documentCssSources()`.
- `firstLine` for `main.css` is always 1. For `index.html` it is the line on which the `<style>` tag starts, computed from the text before the match. For SFCs it comes from the compiler's block location.
- Only directories named exactly `tests` are skipped, and only by `vueFiles`. `main.css` and `index.html` are read at fixed paths.
- `insideTheme` checks `'name' in node` because PostCSS types `parent` as a generic container.
