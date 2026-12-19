---
source: scripts/css-sources.ts
source_sha256: 698d710939fc2a8d68169d3e5e82dc92b05efc1c8785caef974fcaf51016cf5e
<<<<<<< HEAD
context_sha256: 14af33be60c2549334ddb75dd840ea424b123cc1ca21b00608a8a7968b989c20
generated_at: 2026-12-14T09:32:47.109097+00:00
=======
context_sha256: 2e2f41170a8fa4b1f4e58de6fd4cde3387298aca470d5a84febb86a70d393359
generated_at: 2026-12-19T06:00:44.314999+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/css-sources.ts

## Purpose
<<<<<<< HEAD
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
=======
Collects all CSS the app ships with so the stylesheet specs and the CSS audit can analyze it. CSS lives in three places: `src/styles/main.css`, every SFC `<style>` block under `src/` (test folders excluded), and the inline splash `<style>` in `index.html`. Each source records the file line its CSS starts on, so a PostCSS node line maps back to a line in the real file.

## Key elements
- `ROOT` — the repo root (`process.cwd()`); specs and scripts are expected to run from it.
- `MAIN_CSS` — path of the Tailwind entry stylesheet, `src/styles/main.css`.
- `CssSource` — interface describing one piece of CSS: `file` (repo-relative), `css` (text), `firstLine` (file line of the CSS's first line), `scoped` (SFC `<style scoped>`), and `sfc` (any SFC `<style>`).
- `vueFiles(directory = 'src')` — recursively lists `.vue` files, skipping any directory named `tests`. Paths are relative to the repo root.
- `readRoot(file)` — reads a repo-relative file as UTF-8.
- `cssSources()` — returns `main.css` first, then every SFC style block. SFC blocks are parsed with `vue/compiler-sfc`, and `firstLine` comes from the style block's `loc.start.line`.
- `documentCssSources()` — extracts the inline `<style>` blocks of `index.html` with a regex. `firstLine` is computed by counting newlines before the match.
- `insideTheme(node)` — walks up the PostCSS parent chain and returns `true` if the node is inside an `@theme` at-rule (plain or `inline`).

## Relationships
This is a shared helper for the CSS-related checks. The neighbors below are the files in its dependency graph, so they are its consumers or related callers:
- `scripts/audit/css-invasive/scan.ts` — the CSS audit.
- `tests/cross-cutting/css-guidelines.spec.ts`, `css-invasiveness.spec.ts`, `design-tokens.spec.ts`, and `utility-collisions.spec.ts` — the cross-cutting stylesheet specs.
- `scripts/tailwind-build.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` — also linked in the graph. The file itself doesn't show how they use it.

## Notes
- `documentCssSources()` is separate from `cssSources()`, so callers that want the splash CSS must combine the two themselves.
- `firstLine` for `main.css` is always `1`, and `index.html` blocks use the line of the `<style>` tag match start.
- The `index.html` regex doesn't handle `<style>` tags inside comments or strings.
- `insideTheme` checks `'name' in node` because PostCSS types `parent` as a generic container, so `type` alone doesn't narrow it.
>>>>>>> core
