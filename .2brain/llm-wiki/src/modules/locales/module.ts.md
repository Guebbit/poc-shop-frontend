---
source: src/modules/locales/module.ts
generated_at: 2026-12-19T11:27:18.071191+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/module.ts

## Purpose
Module manifest for the `locales` domain (the translation admin surface). It default-exports an object typed `satisfies AppModule`, which the kernel registry reads to learn this module's routes, navigation entry, response schemas and locale loaders. It is the author side of the dynamic translation tier: the screens a translator uses to manage languages and edit their texts.

## Key elements
- **`name: 'locales'`** and **`loadingKeys: ['locales']`** identify the module and its loading key.
- **`routes`** are imported from `./routes`.
- **`navigation`** has one entry, `LocalesList`. Its label key is `navigation.label-locales`. It uses `plural: 2`, `order: 43`, `section: 'admin'` and the `Languages` icon from `lucide-vue-next`.
- **`responseSchemas`** lazy-loads `localesResponseSchemas` from `./response-schemas`.
- **`locales`** lazy-loads the module's own English and Italian dictionaries (`./locales/en.json` and `./locales/it.json`), each passed through `dictionary` from `@/kernel/registry`.
- **`localeOverrides`** holds two reads for the consumer side:
  - `listLocales(timeoutMs)` calls the API's `listLocales` with `{ timeout }`.
  - `getLocaleMessages(locale, app)` calls the API's `getLocaleMessages` with `{ app }`. It casts `response.messages` to `TranslationDictionaries`, because the generated type is an open object while the API serves a nested dictionary.
- **`devBlocks`** is development-only (`import.meta.env.DEV`, otherwise `undefined`). It holds a "Languages" documentation block that links to `docs/modules/locales.md` and to the routes `LocalesList`, `LocalesDictionary` and `NotesList` (the last with `routeOf: 'notes'`). It also has a server-only line saying drafts are staff-only until switched on.

## Relationships
- **`src/modules/locales/routes.ts`** supplies the route definitions. The route names `LocalesList` and `LocalesDictionary` are referenced from the navigation and dev blocks.
- **`src/modules/products/module.ts`** is a sibling module manifest that uses the same `AppModule` shape. Nothing in this file shows a direct dependency on it.
- **`src/modules/locales/tests/locale-overrides-source.spec.ts`** is a test tied to the override source. Its contents are not visible here.
- **`scripts/audit/spec-gaps/SKILL.md`** is an audit-script document in the graph. This file shows no direct interaction with it.
- The consumer of `localeOverrides` is `infrastructure/locale-overrides.ts`, named in this file's comments. It reads at boot and on every locale switch.

## Notes
- The module declares that it depends on no other module. It talks only to `/locales/*`.
- Removing the module removes the editing screens and the overrides read. Languages already bundled keep rendering, because rendering never depended on it.
- There is deliberately a single menu entry. The dictionary board (`LocalesDictionary`) is reached from the languages board's own button, so that other modules' header items don't shift by one slot.
- The `NotesList` dev-block line points at the `notes` module (`routeOf: 'notes'`). That is where translating a record happens.
- Subdomain is `generic`. The context map is in `docs/modules/locales.md`.
