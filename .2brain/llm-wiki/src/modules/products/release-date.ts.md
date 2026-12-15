---
source: src/modules/products/release-date.ts
source_sha256: 944b63f2210e6de89ab6864f6b5a7b9a5c3a89fc3a13d9f715c689c08c6be6fa
context_sha256: 1eead26888548b590a344a2188b01e8c6c8dea8b12eb9b1edead2d7614a46797
generated_at: 2026-12-14T12:21:02.750151+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/release-date.ts

## Purpose
Defines how promise-date (release date) fields are represented and compared. The value is a plain `YYYY-MM-DD` string, identical on the wire and in `<input type="date">`. The server converts the day to and from the shop's midnight, so the browser's time zone never matters. Nothing in this file parses or shifts dates; it only compares strings.

## Key elements
- `isReleaseDateChanged(original, next)`: returns a boolean that is true when the two values differ after `null`/`undefined` are treated as `''`. It only reports whether the day changed. Whether the change affects any buyer is decided server-side (`release-date-impact` counts them). The check exists to skip a preview when the day was left alone.
- `dayChange(held, current)`: builds the value the PATCH should carry for a promise day.
  - If the day changed, it returns `current ?? ''`. `''` clears the date.
  - If the day is unchanged, it returns `undefined`, so the field is left out of the payload.

## Relationships
- `src/modules/products/composables/use-release-date-confirm.ts`, `src/modules/products/index.ts` and `src/modules/products/views/ProductEdit.vue` are listed as graph neighbors. The file content doesn't show how they use these helpers or how the module is exported.
- `src/modules/products/tests/release-date.spec.ts` is the spec for these helpers.

## Notes
- Other fields are resent whole in the PATCH, but a moved promise day notifies buyers who already paid. That is why an untouched day is omitted instead of resent.
- `null`, `undefined` and `''` all mean "no date", so going from `null` to `''` does not count as a change.
- Because the comparison is string-based, it assumes both values use the same `YYYY-MM-DD` format.
