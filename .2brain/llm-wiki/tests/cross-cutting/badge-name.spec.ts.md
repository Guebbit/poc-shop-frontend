---
source: tests/cross-cutting/badge-name.spec.ts
source_sha256: 79c48c2fdfd409ce59759b7476a79a491b80a9e44016f46daff9999d7c09b437
context_sha256: e1390a3a89d4e334fab2f532c27607e25ec5ec6185832b5ea5dba1c5e4007e12
generated_at: 2026-12-14T13:34:44.554781+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/badge-name.spec.ts

## Purpose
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
