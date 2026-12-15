---
source: scripts/audit/design-manual/scripts/capture-matrix.ts
source_sha256: 8a9966bd6310aa19c316b6bc0898054dbe1cdf77c3553b778c5cce985f8906cd
context_sha256: 0fa15cb62b1548888c9d82a303aba82fd74cfe3dec112d542bd322be01ab7699
generated_at: 2026-12-14T09:27:06.730877+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/capture-matrix.ts

## Purpose
Pure function module that decides which screenshots ("shots") a sweep case or action-table row becomes in capture mode. A full cross-product of every case at every size in both themes would produce twice what a reviewer can read, so each rule here picks only the sizes, themes and locales that show something. It has no Cypress or disk dependencies; the sweep calls it once per case at collection time.

## Key elements
- `CaptureCaseShape`: the slice of a sweep case the matrix needs (`name`, `hasPrepare`, optional pinned `viewport`, pinned `theme: 'dark'`, and `only` sizes).
- `PlannedShot`: one planned shot with `id`, `viewport`, `theme` and `locale`. The id is `<module>--<case>--<viewport>--<theme>[--<locale>]`.
- `DEFAULT_LOCALE` (`'en'`): the locale routes are written in.
- `slugOf(text)`: lowercases a label and joins its words with single dashes.
- `moduleOfSpec(specRelative)`: returns the folder under `src/modules`, or `shell` for any other spec path.
- `withLocale(route, locale)`: rewrites the leading `/en` prefix to another locale. It returns the route unchanged for the default locale.
- `expandCase(shape, module, locales)`: the main rule table, which returns the shots for one case:
  - **Plain case:** phone·light, phone·dark, tablet·light, desktop·light.
  - **Case pinned to a size or theme, with no `prepare`:** no shots, since it is a layout variant of a plain case.
  - **`prepare` case:** the pinned size, or phone and desktop, in light. Dark is added only when the case is pinned to dark.
  - **Extra locales:** each adds phone·light for a plain case.
  - **`only`:** filters out sizes the case doesn't fit.
- `expandCaptureCases(shapes, module, locales)`: expands all cases and throws `RangeError` if two shots share an id.
- `ActionState` (`'loading' | 'error' | 'empty'`), `ActionRowShape` and `PlannedActionShot`: types for action-table rows and their shots.
- `statesOfAction(kind)`: maps a row kind to the states photographed:
  - `read` gives loading and error.
  - `empty` gives loading and empty.
  - `slow` gives nothing.
  - `form`, `dialog` and `row` give error only.
- `expandActionRow(shape, module)`: gives each state at phone and desktop, light only. Ids look like `<module>--row-<index>-<slug>-<state>--<viewport>--light`.
- `expandActionRows(rows, module)`: expands a whole table, assigns indices, and throws `RangeError` on duplicate ids.

## Relationships
- `scripts/e2e/viewports.ts`: supplies the `ViewportName` type used for sizes (`phone`, `tablet`, `desktop`).
- `tests/support/e2e/action-table.ts`: the `kind` union of `ActionRowShape` mirrors its `ActionKind`.
- `tests/support/e2e/a11y-sweep.ts` and `tests/support/e2e/design-capture.ts`: sweep and capture-side consumers that match the "called once per case at collection time" description. The file itself doesn't show how they call it.
- `scripts/audit/design-manual/scripts/capture-scope.ts`: a sibling in the same capture tooling. The file shows no direct interaction.
- `tests/unit/scripts/audit/capture-matrix.spec.ts`: the unit test for these functions.

## Notes
- Duplicate-id checks exist because ids become file names, and a duplicate would overwrite another shot.
- Action row slugs are truncated to 48 characters, with a trailing dash stripped. The row index in the id keeps rows with similar opening words apart.
- A `hasPrepare` case with `only` set can end up with no sizes, so it yields no shots. A pinned `viewport` bypasses the `only` filter.
- `PREPARED_SIZES` (phone, desktop) is reused for action rows, because dialogs are fullscreen on phone and float on desktop.
