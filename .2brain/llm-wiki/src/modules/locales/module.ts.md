---
source: src/modules/locales/module.ts
generated_at: 2026-12-14T11:24:59.772669+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/module.ts

## Purpose
Module manifest for the `locales` domain (the translation admin surface). It declares the module's routes, navigation entry, response-schema loader, bundled locale loaders and the two API calls used for locale overrides, all through the `AppModule` shape the kernel registry reads. The doc comment says it covers which languages exist and what has been edited into them. It is the "author" half of the dynamic translation tier. Its subdomain is `generic`.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object. Its fields are:
  - `name: 'locales'` and `loadingKeys: ['locales']`.
  - `routes`: imported from `./routes`.
  - `navigation`: one entry, `LocalesList`. It has label `navigation.label-locales`, `plural: 2`, `order: 43`, `section: 'admin'` and the `Languages` icon from lucide.
  - `responseSchemas`: lazy `import('./response-schemas')`, which resolves to `localesResponseSchemas`.
  - `locales`: lazy loaders for the `en` and `it` dictionaries (JSON files under `./locales/`), each passed through the registry's `dictionary` helper.
  - `localeOverrides`: two reads, `listLocales(timeoutMs)` and `getLocaleMessages(locale, app)`. They wrap the `@api` calls `listLocales` and `getLocaleMessages`. The second casts the generated open-object `messages` to `TranslationDictionaries`.
  - `devBlocks`: dev-only documentation blocks (see Notes).

## Relationships
- `./routes` supplies the route table. The navigation entry `LocalesList` and the dev-block route names `LocalesList` and `LocalesDictionary` refer to routes defined there.
- `src/modules/locales/tests/locale-overrides-source.spec.ts` is the related test. From the graph alone, it presumably covers the `localeOverrides` source.
- `src/modules/products/module.ts` is a sibling manifest using the same `AppModule` contract. The dev block's "Translate a record" line points at `NotesList` with `routeOf: 'notes'`, a route owned by a different module, not by `products`.
- Outside the graph neighbors, the file imports `@api` (the `/locales/*` calls) and `@/kernel/registry` (`dictionary`, `AppModule`). It imports the `TranslationDictionaries` type from `@/i18n`.

## Notes
- The doc comment says a separate consumer, `infrastructure/locale-overrides.ts`, reads `localeOverrides` at boot and on every locale switch.
- Deleting this module removes the admin screens and the overrides read. Already-bundled languages keep rendering, because rendering never depended on it.
- The module depends on no other module and talks only to `/locales/*`.
- Only one menu entry exists on purpose. The dictionary board (`LocalesDictionary`) is reached from the languages board's button, so it does not become a second header item.
- `devBlocks` is gated on `import.meta.env.DEV`, so it is `undefined` in production builds and no text is shipped. One line is marked `serverOnly`: "Drafts are staff's until switched on".
- Further context is in `docs/modules/locales.md`.
