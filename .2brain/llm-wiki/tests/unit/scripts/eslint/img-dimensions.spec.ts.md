---
source: tests/unit/scripts/eslint/img-dimensions.spec.ts
source_sha256: 5bcee1c5cea7b8d88b04e6101c595c465bfc0857dc541bc5a5dd80538d4997cf
context_sha256: f5c831dc3eccc213b0f7da2bee219f8782cd142d17672d8c411f9a1ec4c06314
generated_at: 2026-12-14T15:02:33.952568+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/img-dimensions.spec.ts

## Purpose
Vitest unit tests for the custom ESLint rule `imgDimensions` from `scripts/eslint/img-dimensions`. The rule reports an `<img>` lacking `width` + `height`, and a `<v-img>` lacking an `aspect-ratio` or both `width` and `height`. The tests run the rule over `.vue` templates using ESLint's `RuleTester`.

## Key elements
- **`RuleTester.describe` / `RuleTester.it` assignment**: points `RuleTester` at vitest's `describe` and `it`, since vitest has no globals.
- **`tester`**: a `RuleTester` configured with `vue-eslint-parser` as the parser and `@typescript-eslint/parser` as the script parser (`ecmaVersion: 'latest'`, `sourceType: 'module'`), so the template is parsed.
- **`sfc(template)`**: helper that wraps a template string in `<template>…</template>` and returns `{ code, filename }`, using a fixed placeholder `.vue` filename so the code is parsed as a Vue single-file component.
- **`tester.run('img-dimensions', imgDimensions as never, …)`**: runs the cases below. The rule is cast `as never` to satisfy the typings.
  - **Valid**:
    - `<img>` with static or bound `width`/`height`.
    - `<v-img>` with static or bound `aspect-ratio`, or with both `width` and `height`.
    - `<VImg>` (PascalCase) with `aspect-ratio`.
    - `<img v-bind="attrs" />`.
    - `<picture />`, which the rule ignores.
  - **Invalid**:
    - `<img>` with no size, only `width`, or only `height` → `imgSize`.
    - `<v-img>` with no size, or only `width` → `vImgSize`.
    - `<VImg>` with no size → `vImgSize`.

## Relationships
- Imports `imgDimensions` from `scripts/eslint/img-dimensions.ts` and tests its two message IDs, `imgSize` and `vImgSize`.
- Uses the external packages `eslint`, `vitest`, `@typescript-eslint/parser` and `vue-eslint-parser`.

## Notes
- A bare `v-bind="attrs"` on `<img>` is treated as valid, since the spread may supply the dimensions.
- `<v-img>` and `<VImg>` are both covered and report the same `vImgSize` message.
- All cases use the same placeholder `.vue` filename, so only Vue SFC templates are exercised.
