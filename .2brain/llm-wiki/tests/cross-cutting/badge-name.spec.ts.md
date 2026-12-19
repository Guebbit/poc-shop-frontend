---
source: tests/cross-cutting/badge-name.spec.ts
source_sha256: 79c48c2fdfd409ce59759b7476a79a491b80a9e44016f46daff9999d7c09b437
<<<<<<< HEAD
context_sha256: e1390a3a89d4e334fab2f532c27607e25ec5ec6185832b5ea5dba1c5e4007e12
generated_at: 2026-12-14T13:34:44.554781+00:00
=======
context_sha256: 6cc61c38925229054ef1c3a190af435a89d24636e6c860c0cb12e7138b090a48
generated_at: 2026-12-19T06:25:41.064113+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/badge-name.spec.ts

## Purpose
<<<<<<< HEAD
A Vitest guard that every `<v-badge>` rendered by the app has an accessible name. Without a `label`, Vuetify's badge is announced as "Badge" and the count is lost to screen reader users. The missing attribute is visually invisible and no lint rule checks for it, so this test enforces the rule across all shipped `.vue` files. It pins the invariant rather than folding the duplicated badge markup into a shared component. A shared component could not cover `AppNavIconButton`, which wraps a button rather than a list item, or any future surface.

## Key elements
- `componentFiles(directory)`: recursively lists `.vue` files under a directory and skips any folder named `tests`.
- `tagEnd(source, start)`: finds the `>` that closes a tag. It skips `>` inside quoted attribute values and returns `undefined` if the tag is unterminated.
- `badgeTagsOf(source)`: returns the opening tag text of every `<v-badge` in a file, using `tagEnd`. It is quote-aware because a naive `/<v-badge[^>]*>/` would stop at a `>` in an expression like `:content="count > 99 ? '99+' : count"`. That would truncate later attributes and report a correct badge as unnamed.
- `isNamed(tag)`: a regex check for `label`, `:label`, `aria-label`, `:aria-label` or `aria-hidden` as an attribute. `aria-hidden` is the deliberate opt-out for purely decorative badges.
- `badgesInSource()`: collects `{ file, tag }` for every badge under `<cwd>/src`, with file paths relative to the repo root.
- Test `names every v-badge the app renders`: fails with one message per offending file, in the form `<file> renders a v-badge with no label, aria-label or aria-hidden`.
- Test `is checking the badges it is meant to be checking`: a canary asserting at least one badge is found. It stops the scanner from passing by matching nothing.

## Relationships
`tests/unit/kernel/use-badge-refresh.spec.ts` is a graph neighbor. The file content shows no import or direct interaction between the two. The docblock names `AppNavMenu`, `AppNavigation` and `AppNavIconButton` as the components it protects, and `AppNavIconButton` takes an optional `badgeLabel` prop.

## Notes
- It reads source text with `fs` and regexes. It does not mount components, so badges created behind a wrapper or dynamically are not seen.
- It assumes `process.cwd()` is the repo root.
- The canary floor is deliberately 1 rather than the current badge count, so removing a domain doesn't also remove the canary.
- It only checks that a naming attribute is present, not that its value is meaningful.
=======
A Vitest guard that every `<v-badge>` in the app's shipped `.vue` files has an accessible name. Without a `label`, Vuetify's badge is announced as "Badge" and the count is never read out. The result looks the same on screen, and no lint rule checks for it. The test enforces this one invariant across all components. It does not rely on a shared component, because `AppNavIconButton` renders its badge around a button and could never share a list-entry component.

## Key elements
- `componentFiles(directory)`: recursively lists `.vue` files and skips any folder named `tests`.
- `tagEnd(source, start)`: returns the index of the `>` that closes a tag. It ignores any `>` inside a quoted value, and returns `undefined` if the tag never terminates.
- `badgeTagsOf(source)`: returns the full opening tag of every `<v-badge`. It uses `tagEnd` instead of a `/<v-badge[^>]*>/` regex, so values like `:content="count > 99 ? '99+' : count"` don't cut off later attributes.
- `isNamed(tag)`: a regex check for `label`, `:label`, `aria-label`, `:aria-label` or `aria-hidden` used as an attribute.
- `badgesInSource()`: scans `src/` (resolved from `process.cwd()`) and returns `{ file, tag }` pairs, with `file` relative to the repo root.
- Test `names every v-badge the app renders`: fails with one message per unnamed badge, in the form `<file> renders a v-badge with no label, aria-label or aria-hidden`.
- Test `is checking the badges it is meant to be checking`: a canary that asserts at least one badge is found.

## Relationships
The neighbors `tests/unit/kernel/use-badge-refresh.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are related only through the dependency graph. This file doesn't import them or anything else from the repo. It only reads `src/**/*.vue` from disk. The header names `AppNavMenu`, `AppNavigation` (inline badges) and `AppNavIconButton` (optional `badgeLabel` prop) as the current badge sites.

## Notes
- Tests must run from the repo root, because `ROOT` is `process.cwd()`.
- `aria-hidden` is the accepted way to mark a badge as decorative, such as a status dot with no information. It has to be added on purpose.
- The check is a text match on the tag. It confirms that an attribute is present, not that its value is meaningful.
- The canary threshold is deliberately 1, not the current badge count, so removing a domain doesn't also remove the canary.
- The canary exists because a scanner that stops matching, for example after a Vuetify rename or badges moving behind a wrapper, would pass the main test while enforcing nothing.
>>>>>>> core
