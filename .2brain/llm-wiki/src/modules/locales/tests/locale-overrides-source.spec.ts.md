---
source: src/modules/locales/tests/locale-overrides-source.spec.ts
source_sha256: 860c1529c870b2e6c6f59584ed0bd7b7c22b5cdfcbeab23acb13ba2309c776e4
context_sha256: 417f59d2155be44f94f1f45930fbc5b3bcedc171909d3b180c7f4b8cbc8de19c
generated_at: 2026-12-14T11:28:45.437738+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/locale-overrides-source.spec.ts

## Purpose
Vitest spec that checks the real mapping behind the `localeOverrides` source declared by the `locales` module. That source is what `src/infrastructure/locale-overrides.ts` consumes. The spec verifies that the two reads pass the boot timeout on, name the app, and unwrap the dictionary from `messages`. The consumer's own specs register a fake with the same mapping, so this is the only place the real mapping is tested.

## Key elements
- **`vi.mock('@api', ...)`**: keeps the real `@api` exports (via `importOriginal`) and replaces `listLocales` and `getLocaleMessages` with `vi.fn()` mocks.
- **`source`**: `localesModule.localeOverrides`, the declared source under test. A build without this module would not have it.
- **Test "passes the boot timeout on…"**: mocks `listLocales` to resolve a manifest (`{ locales: [], default: 'en', fallback: 'en' }`). It calls `source.listLocales(1500)`, then expects `listLocales` to be called exactly once with `{ timeout: 1500 }` and the answer to be the same manifest object (`toBe`).
- **Test "asks GET /locales/{locale}/messages…"**: mocks `getLocaleMessages` to resolve `{ locale: 'it', revision: 1, messages: { greeting: 'Ciao' } }`. It calls `source.getLocaleMessages('it', 'demo-fe')`, then expects `getLocaleMessages` to be called exactly once with `('it', { app: 'demo-fe' })` and the result to equal only the inner `messages` (`{ greeting: 'Ciao' }`).

## Relationships
- Imports the default export of `src/modules/locales/module.ts` (`../module`) and tests its `localeOverrides` property.
- Imports `listLocales` and `getLocaleMessages` from `@api` (the generated API client). These are mocked, so no real HTTP calls are made.
- The file's header comment names the consumer of this source, but this spec does not import it.

## Notes
- The tests return their promises instead of using `async`/`await`.
- The mocks are not reset in the file. Each test relies on `toHaveBeenCalledExactlyOnceWith` and on the two tests using different mocked functions.
