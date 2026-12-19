---
source: tests/cross-cutting/badge-name.spec.ts
source_sha256: 79c48c2fdfd409ce59759b7476a79a491b80a9e44016f46daff9999d7c09b437
context_sha256: 6cc61c38925229054ef1c3a190af435a89d24636e6c860c0cb12e7138b090a48
generated_at: 2026-12-19T11:59:34.612202+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/badge-name.spec.ts

## Purpose
A Vitest guard that every `<v-badge>` in the app's shipped `.vue` files has an accessible name. Without a `label`, Vuetify's badge is announced as "Badge" and the count never reaches screen reader users. The visual result is identical either way, and no lint rule covers it. The file pins the invariant instead of folding the duplicated badge markup into a shared component. A shared component would not cover `AppNavIconButton`, which wraps a button rather than a list item, or any future surface.

## Key elements
- `componentFiles(directory)`: recursively lists `.vue` files under a directory and skips any folder named `tests`.
- `tagEnd(source, start)`: returns the index of the `>` that closes a tag, ignoring `>` inside quoted attribute values. It returns `undefined` if the tag is unterminated.
- `badgeTagsOf(source)`: returns the opening tag text of every `<v-badge`. It uses a quote-aware scan, not `/<v-badge[^>]*>/`. A value such as `:content="count > 99 ? '99+' : count"` would end a naive match early. A badge whose `label` came later in the tag would then be reported as missing one, and people would reorder attributes to silence the guard.
- `isNamed(tag)`: true if the tag has `label`, `:label`, `aria-label`, `:aria-label` or `aria-hidden`.
- `badgesInSource()`: returns `{ file, tag }` for every badge under `src/`, with the file path relative to the repo root.
- Test `names every v-badge the app renders`: expects no unnamed badges. Each failure message is `<file> renders a v-badge with no label, aria-label or aria-hidden`.
- Test `is checking the badges it is meant to be checking`: a canary that expects at least one badge to be found.

## Relationships
The file reads `.vue` source directly from the `src` directory under the repo root and imports nothing from the app. The two graph neighbors, `tests/unit/kernel/use-badge-refresh.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts`, are not referenced in the file's content, and it has no visible dependency on either.

## Notes
- Tests must run from the repo root, because `ROOT` is taken from the current working directory.
- `aria-hidden` counts as a name on purpose. It lets a purely decorative badge, such as a status dot, opt out explicitly.
- The canary's floor of 1 is deliberately not the current badge count, so removing a domain does not also remove the canary. It guards against the scanner silently matching nothing, for example after a Vuetify rename or after badges move behind a wrapper.
- Detection is a regex on the tag text. It checks for the presence of an attribute, not whether the attribute's value is meaningful.
- Only literal `<v-badge` tags are scanned. A badge rendered through a wrapper component is only checked at the wrapper's own `<v-badge>`.
