---
source: tests/cross-cutting/form-idiom.spec.ts
generated_at: 2026-12-19T12:01:10.469494+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/form-idiom.spec.ts

## Purpose
A Vitest spec that statically scans the `.vue` files under `src/modules` to enforce one wiring idiom for every form. It exists because forms that omit a required option, such as `formElement`, still show their errors. They just never move focus, so screen-reader users get no cue about which field to fix. No other test catches that. The file has no shared composable. Each call site supplies the answers directly, and this spec checks that it does.

## Key elements
- `componentFiles()` lists every `.vue` file under `src/modules`, skipping any path with a `tests` segment.
- `sourceOf(file)` reads a repo-relative file as text.
- `formComponents()` returns the component files whose source mentions `useStructureFormValidation`. This is the population the form rules apply to.
- `formValidationCallsOf(source)` extracts each `useStructureFormValidation(...)` call's text by balanced-parenthesis scanning. It handles generic arguments, and a stray `ref="formElement"` in a template can't satisfy it.
- `propertyNamesOf(objectLiteral)` returns the statically known keys of an object literal. It covers `key: value`, shorthand and method shorthand, and skips spreads.
- `optionKeysOf(call)` parses a call snippet with the TypeScript compiler API and returns the property names of the last argument. It returns `[]` if that argument isn't an object literal. This avoids false passes from substring matches in comments or strings.
- `NO_LEAVE_GUARD` is a record of one-shot views exempt from `useLeaveGuard`, each with a reason: Login, Signup, PasswordResetRequest, PasswordResetConfirm and tasks/Contact.
- `formViews()` returns routed views (paths containing `views`) that use `useStructureFormValidation`, `useTranslatedEntityForm` or `<TranslationTabs`.

Test groups:
- **one form idiom**
  - Every form call must supply `revalidateOn` and `onInvalid`.
  - Every non-dialog form must supply `formElement`. Files whose path includes a `components` directory segment are treated as dialogs and exempt.
  - A canary test asserts that `formComponents()` is non-empty.
- **leave guard on record-editing pages**
  - Every form view not in `NO_LEAVE_GUARD` must contain `useLeaveGuard(`.
  - A second test asserts that `formViews()` has more entries than `NO_LEAVE_GUARD`.
- **optionKeysOf**: unit tests checking that it reads all key styles, ignores comments and unrelated strings, and returns `[]` for a bare-variable options argument.

## Relationships
The listed neighbors (`src/modules/shop-tasks/tests/notices.spec.ts`, `tests/unit/kernel/use-badge-refresh.spec.ts`, `tests/unit/scripts/mutation/ci/waves.spec.ts`) have no imports or calls in this file's content. They are related only through the dependency graph. The file's real dependencies are the `src/modules` source files it reads from disk and the `typescript` package.

## Notes
- Specs under a `tests` directory are excluded from the scan, so the module specs aren't checked.
- The "dialog" exemption is a path heuristic: any file under a `components` directory skips the `formElement` rule.
- `useLeaveGuard` is detected by the substring `useLeaveGuard(`, not by parsing.
- The canary tests use a floor of 1 form, so deleting a domain doesn't also remove the check.
