---
source: src/modules/locales/module.ts
<<<<<<< HEAD
generated_at: 2026-12-14T11:24:59.772669+00:00
=======
generated_at: 2026-12-19T06:18:53.932343+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/module.ts

## Purpose
<<<<<<< HEAD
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
=======
Module manifest for the `locales` domain (the translation admin surface). It default-exports an `AppModule` object that the kernel registry reads. The object declares the module's routes, navigation entry, response schemas, its own i18n dictionaries, and the two API calls used to load locale overrides. The module is the "author" side of the dynamic translation tier: it provides the screens where translators edit languages and messages. It depends on no other module and talks only to `/locales/*`.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest. Its fields:
  - `name: 'locales'` and `loadingKeys: ['locales']`.
  - `routes`: imported from `./routes`.
  - `navigation`: a single entry, `LocalesList`. It uses the label `navigation.label-locales`, `plural: 2`, `order: 43`, the `admin` section and the `Languages` icon from `lucide-vue-next`.
  - `responseSchemas`: a lazy `import('./response-schemas')` that resolves to `localesResponseSchemas`.
  - `locales`: lazy loaders for `en` and `it`. Each lazily imports a per-language JSON dictionary and passes it through the registry's `dictionary` helper.
  - `localeOverrides`: `listLocales(timeoutMs)` and `getLocaleMessages(locale, app)`. They wrap the `@api` calls `listLocales` and `getLocaleMessages`. The second casts the generated open-object `messages` to `TranslationDictionaries`.
  - `devBlocks`: development-only documentation blocks. They are `undefined` when `import.meta.env.DEV` is false. The "Languages" block links to `docs/modules/locales.md` and to the `LocalesList`, `LocalesDictionary` and `NotesList` routes (the last with `routeOf: 'notes'`). It also has one `serverOnly` line.

## Relationships
- `src/modules/locales/routes.ts` supplies the `routes` array. The route names it defines include `LocalesList` and `LocalesDictionary`, which the navigation entry and `devBlocks` refer to.
- `src/modules/locales/tests/locale-overrides-source.spec.ts` is a neighbouring spec. It presumably covers the `localeOverrides` source this manifest provides, but its contents are not shown.
- `@/kernel/registry` provides the `AppModule` type and the `dictionary` helper.
- `@api` provides the `listLocales` and `getLocaleMessages` calls.
- According to the file's doc comment, the consumer of `localeOverrides` is `infrastructure/locale-overrides.ts`, which reads it at boot and on every locale switch.

## Notes
- The dictionary board is deliberately not a second menu item. It is reached from the languages board's own button. A second header item would promote a sub-view to a peer and shift every other module's header by one slot.
- Removing this module removes the screens and the overrides read. Languages already bundled keep rendering, because rendering never depended on it.
- `devBlocks` text is gated on `import.meta.env.DEV`. Vite folds the check to false in a build, so none of that text reaches production.
- The module's subdomain is `generic`. The server side holds the modelling effort.
>>>>>>> core
