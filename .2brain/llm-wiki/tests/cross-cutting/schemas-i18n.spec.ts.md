---
source: tests/cross-cutting/schemas-i18n.spec.ts
source_sha256: 5c7bc5031f90c0fee53001e9e5e007e661cf59bf7010f97a9e17524385bc43fc
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:40:30.570278+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/schemas-i18n.spec.ts

## Purpose
Vitest spec that verifies Zod schemas follow the active locale, using an invented, domain-agnostic schema and a synthetic dictionary instead of real domain schemas. This keeps the spec from breaking when a domain module is deleted. It runs against the real vue-i18n instance, with no `vi.mock`.

## Key elements
- **`EN` / `IT`**: the expected English and Italian message strings.
- **`registerLocaleContributors({...})`**: registers synthetic `en` and `it` contributors that supply `madeUpForm.emailInvalid`. This is used instead of `wireModulesIntoCore()`.
- **`madeUpSchema`**: a `z.object` with `email: z.email({ error: () => translate('madeUpForm.emailInvalid') })`. The message is a thunk, which Zod v4 calls at parse time.
- **`setLocale(locale)`**: calls `loadLocale` and then waits for `nextTick`.
- **`messagesOf(value)`**: returns the issue messages from `madeUpSchema.safeParse` in the current locale.
- **`createHarness(options)`**: a small component that wraps `useStructureFormValidation` with `madeUpSchema`. It renders `formErrors.email` in a `<p class="error">`.
- **Suite "a thunked schema follows the active locale"**: parses the same schema object in English and then Italian, and expects different messages.
- **Suite "displayed errors and a locale switch"**:
  - With `revalidateOn: i18n.global.locale`, an error already on screen is re-translated after a locale switch.
  - A form that was never validated stays empty after a locale switch.
  - Without `revalidateOn`, the displayed error stays English after the switch to Italian.

## Relationships
- Imports `i18n`, `loadLocale`, `registerLocaleContributors` and `translate` from `@/i18n`.
- Imports `useStructureFormValidation` from `@guebbit/vue-toolkit`.
- Uses `zod`, `@vue/test-utils` and `vue`.
- The graph lists no neighbors, and this spec imports no other project test files.

## Notes
- Messages must be thunks (`error: () => translate(...)`), not `error: translate(...)`. A plain call would freeze the message in whatever language was active at schema creation.
- A thunk cannot fix errors that are already displayed. `validate()` copies resolved strings into `formErrors`, so only re-running it, which `revalidateOn` does, re-translates them.
- The "goes stale without `revalidateOn`" test pins the current behavior. If it starts failing, the spec's comment says the `revalidateOn` option has become redundant and should be removed, not the test.
- Both suites reset the locale to `en` in `beforeAll` and `afterEach`, because the i18n instance is shared global state.
- Per-module coverage of each module's own messages lives in separate per-module spec files, as described in the file's comments.
