---
source: src/modules/products/tests/use-release-date-confirm.spec.ts
source_sha256: 2d557f258e3f0b3b2164a28f019261e6b655b7f106b5100a3957996c4b31010d
context_sha256: e8552ff723bf3a275ff99adaa84da8c15929843d8816d263bf6c10ed1cde2fe0
generated_at: 2026-12-14T12:31:15.689166+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/use-release-date-confirm.spec.ts

## Purpose
Vitest spec for the `useReleaseDateConfirm` composable, which backs the product form's release-date check. It verifies that a changed release date triggers a server preview of how many buyers would be emailed, that an unchanged date skips the question, and that the save continues if the preview fails.

## Key elements
- `previewRelease`: a hoisted `vi.fn()` that stands in for `previewReleaseDateImpact` from the mocked `@api` module. `previewRestockDateImpact` is also stubbed in that mock but isn't used in this file.
- `vue-i18n` mock: `useI18n` returns a `t` that echoes the key.
- `HELD` (`'2027-03-15'`): the date the product currently holds, passed to the composable as a getter (`() => HELD`).
- `EARLIER` (`'2027-03-01'`): a different date, typed into the input.
- `beforeEach`: sets a fresh Pinia, clears mocks, and spies on `useSessionStore().can` to return `true`.
- Tests in `describe('confirmReleaseDateMove')`:
  - **Earlier date:** a changed date, even an earlier one, calls the preview once. With `notify: 0` the result is `true`.
  - **Unchanged date:** passing `HELD` does not call the preview and resolves `true`.
  - **Buyers to notify:** with `notify: 3`, `useDialogStore().confirm` is called once. When it resolves `false`, `confirmReleaseDateMove` resolves `false`. The input here is `''`, so an empty value counts as a change from `HELD`.
  - **Preview failure:** a rejected preview resolves `true`, so the save proceeds.

## Relationships
- Tests `useReleaseDateConfirm` and its `confirmReleaseDateMove(id, date)` from `src/modules/products/composables/use-release-date-confirm.ts`.
- Also imports `useSessionStore` and `useDialogStore` and spies on their `can` and `confirm` methods. It does not replace the stores.

## Notes
- The module doc says a visitor who cannot read orders also skips the question. No test covers that case: `can` is always mocked to `true`.
- Tests return promises (`.then`) instead of using `async/await`.
