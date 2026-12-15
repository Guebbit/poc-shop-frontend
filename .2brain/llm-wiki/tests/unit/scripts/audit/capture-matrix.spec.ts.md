---
source: tests/unit/scripts/audit/capture-matrix.spec.ts
source_sha256: 92d5eab245d434fc5d706e154c4cc3bc7347431ea6a46f9606ea569e4003a67e
context_sha256: ee0f5a95631bea8ee2de84e3ee2feee73a608893f41908c3b3c1ba84201a8c09
generated_at: 2026-12-14T14:55:05.931329+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/capture-matrix.spec.ts

## Purpose
Vitest unit tests for the design-manual audit's capture matrix. They pin down which screenshots ("shots") a sweep case or an action row expands into, covering viewports, themes, locales, state variants and the ids used to name each shot.

## Key elements
- **`expandCase` tests**
  - A plain case yields four shots: phone·light, phone·dark, tablet·light and desktop·light.
  - A case that only pins a viewport or a theme (and has no prepare step) yields no shots.
  - A prepared case yields phone and desktop by default. If pinned to a viewport, it yields one shot at that viewport. If pinned to dark, it also gets a dark shot. `only` narrows the viewports.
  - Extra locales add one phone·light shot per locale to a plain case. This does not happen for prepared cases, or when `only` excludes phone.
- **`expandCaptureCases` tests**
  - Shot ids are unique, for example `cart--cart-page--phone--light`.
  - Two cases whose names slug to the same value throw `RangeError`.
- **`slugOf`, `moduleOfSpec`, `withLocale` tests**
  - `slugOf` lowercases a label and joins its words with dashes.
  - `moduleOfSpec` returns the module name from a `src/modules/<name>/...` path, or `shell` for other specs.
  - `withLocale` rewrites only the leading locale segment of a path.
- **`statesOfAction` tests** map each row kind to its states:
  - `read` → loading, error
  - `empty` → loading, empty
  - `form`, `dialog`, `row` → error
  - `slow` → none
- **`expandActionRow` and `expandActionRows` tests**
  - Each state is shot at phone and desktop, light theme only.
  - Ids have the form `<module>--row-<index>-<slug>-<state>--<viewport>--<theme>`.
  - The name slug is cut at 48 characters, and a trailing dash left by the cut is dropped.
  - `slow` rows yield no shots.
  - Rows with identical long names stay distinct because the index is in the id.

## Relationships
Tests the exports of `scripts/audit/design-manual/scripts/capture-matrix.ts` (`expandCase`, `expandCaptureCases`, `expandActionRow`, `expandActionRows`, `statesOfAction`, `slugOf`, `moduleOfSpec`, `withLocale`). It imports them by relative path and has no other dependencies besides Vitest.

## Notes
- Locale arguments are passed as the third argument of `expandCase`, for example `['en', 'it']`. Locale shots get an id suffix such as `--it`.
- The 48-character cut test relies on a name that puts a space (slugged to a dash) exactly at the cut.
