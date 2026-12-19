---
source: tests/cross-cutting/form-idiom.spec.ts
<<<<<<< HEAD
source_sha256: cd2949b1b1a495c2e0418525d13fda4ac75e152a431fe4d53d3f4bf2b9b916a0
context_sha256: b4e01eaf370837f884a8c3a03c01814a75673e37b8e268fc5b9ce962ab04caea
generated_at: 2026-12-14T13:37:04.115315+00:00
=======
source_sha256: caba9e73e1988f9953a50a827c2dbee00b75fa482d50ffe24cf513ca010482a5
context_sha256: 6cc61c38925229054ef1c3a190af435a89d24636e6c860c0cb12e7138b090a48
generated_at: 2026-12-19T06:26:41.461352+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/form-idiom.spec.ts

## Purpose
<<<<<<< HEAD
A Vitest "architecture test" that statically scans every `.vue` file under `src/modules` and enforces that all forms are wired the same way. There is deliberately no wrapping composable, so this spec is what makes call sites supply the right answers. The failures it guards against are silent. For example, a form without `formElement` still shows errors but never moves focus, so screen-reader users get no feedback. Other tests would not catch that.

## Key elements
- **`componentFiles()`**: lists the module `.vue` files, excluding any path containing a `tests` directory.
- **`formComponents()`**: the subset of those files whose source mentions `useStructureFormValidation`. This is the population the rules apply to.
- **`formValidationCallsOf(source)`**: extracts each `useStructureFormValidation(...)` call by scanning for balanced parentheses, not by regex. This avoids false matches from a stray `ref="formElement"` in a template and copes with generic arguments.
- **`propertyNamesOf` / `optionKeysOf(call)`**: parse a call with the TypeScript compiler API and return the property names of the last argument, if it is an object literal. They handle `key: value`, shorthand and method shorthand, and skip spreads. They return `[]` when the options are a bare variable or absent. Comments and strings cannot fool them, unlike `call.includes(...)`.
- **`NO_LEAVE_GUARD`**: a map of one-shot form views (Login, Signup, PasswordResetRequest, PasswordResetConfirm, tasks `Contact`) to the reason each is exempt from the leave guard.
- **`formViews()`**: `.vue` files in a `views` directory that use `useStructureFormValidation`, `useTranslatedEntityForm` or `<TranslationTabs`.
- **Test groups**
  - `one form idiom`:
    - Every call must supply `revalidateOn` and `onInvalid`.
    - Every non-`components/` (page) form must supply `formElement`.
    - A canary checks that `formComponents()` is non-empty.
  - `leave guard on record-editing pages`:
    - Every form view not in `NO_LEAVE_GUARD` must contain `useLeaveGuard(`.
    - A population check requires more form views than `NO_LEAVE_GUARD` has entries.
  - `optionKeysOf`: unit tests covering key styles, comment/string false positives and a bare-variable options argument.

## Relationships
The listed neighbors, `src/modules/shop-tasks/tests/notices.spec.ts` and `tests/unit/kernel/use-badge-refresh.spec.ts`, are other specs. This file does not import them. It reads module sources from disk with `node:fs` and parses them with `typescript`, so it depends on the module `.vue` files, not on other tests. Specs under a `tests` directory are excluded from the scan.

## Notes
- Dialog forms are exempt from the `formElement` rule. The check treats any file whose path contains a `components` directory as a dialog, and the rationale given is that a dialog already traps focus.
- The focus target is found via `aria-invalid`, which `fieldErrorProps` binds. The spec does not verify that binding.
- The leave-guard check is a plain substring match for `useLeaveGuard(`. The AST-based key parsing applies only to the `useStructureFormValidation` options.
- To exempt a new one-shot view from the leave guard, add it to `NO_LEAVE_GUARD` with a reason.
- The canary floors are intentionally low (`> 0`, and more views than exemptions) so that deleting a domain does not remove them.
=======
A Vitest spec that statically enforces one form-wiring idiom across every `.vue` file under `src/modules`. Forms that use `useStructureFormValidation` must supply the same answers each time. Missing answers cause no hard failure, such as a form that never moves focus to its first invalid field, so no other test would catch them. The file reads source text and parses it with the TypeScript compiler API. It never mounts a component.

## Key elements
- `componentFiles()` lists every `.vue` file under `src/modules`, excluding any path containing a `tests` segment.
- `sourceOf(file)` returns a repo-relative file's text.
- `formComponents()` returns the component files whose source mentions `useStructureFormValidation`.
- `formValidationCallsOf(source)` extracts each `useStructureFormValidation(...)` call's text by balancing parentheses. A regex would be fooled by a stray `ref="formElement"` in the template or by generic arguments like `<{ email?: string }>`.
- `propertyNamesOf(objectLiteral)` returns the statically known property names of an object literal. It counts `key: value`, shorthand and method shorthand, and skips spreads.
- `optionKeysOf(call)` parses a call snippet as a standalone TS file and returns the property names of its last argument when that is an object literal. It returns `[]` otherwise, for example when the options are a bare variable. It is more reliable than a substring check, which comments or unrelated strings can fool.
- `NO_LEAVE_GUARD` is a map of the one-shot account views exempt from the leave-guard rule, each with a reason: Login, Signup, PasswordResetRequest and PasswordResetConfirm.
- `formViews()` returns the component files with a `views` path segment that use `useStructureFormValidation`, `useTranslatedEntityForm` or `<TranslationTabs`.
- Test suites:
  - `one form idiom`:
    - Every call supplies `revalidateOn` and `onInvalid`.
    - Every form outside a `components/` directory (a page form, not a dialog) supplies `formElement`.
    - A canary test checks that the form population is non-empty.
  - `leave guard on record-editing pages`:
    - Every form view not in `NO_LEAVE_GUARD` must contain `useLeaveGuard(`.
    - A population check requires more form views than `NO_LEAVE_GUARD` has entries.
  - `optionKeysOf — real keys, not a substring match`: unit tests for the parser. They cover all key styles, keywords in comments or strings, and a bare-variable options argument.

## Relationships
The listed neighbors, `tests/unit/kernel/use-badge-refresh.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts`, are other spec files. This file does not import them, and its content shows no direct interaction with them. Its real dependencies are `vitest`, `typescript`, Node `fs`, `path` and `url`, and the `.vue` sources under `src/modules`.

## Notes
- Dialogs are exempt from the `formElement` rule. They are identified only by a `components` path segment, and the file's comment explains that a dialog already traps focus.
- The focus target is found via `aria-invalid`, which `fieldErrorProps` binds on every field, so there is no `formElement`-style option for individual fields.
- The population checks use a floor, not the current form count, so deleting a domain doesn't also delete the canary.
- A call whose options are a bare variable yields no keys and so counts as missing every option.
>>>>>>> core
