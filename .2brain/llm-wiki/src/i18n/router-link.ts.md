---
source: src/i18n/router-link.ts
source_sha256: adf2f3a27d079ef30a34c6469099a9865230913f67a4ae6b9ccf6f54999c9554
context_sha256: a8bb1b68b394edbeff9cfbac118b8d71f006f07f280b3e5072806ec4c091410e
generated_at: 2026-12-14T09:55:53.915888+00:00
model: claude-code:claude-sonnet-5-5
---

# src/i18n/router-link.ts

## Purpose
Rewrites any vue-router location so it carries the current locale. String and `path`-based locations get a locale path prefix, while named locations get `params.locale` injected. The two forms need different handling because vue-router ignores `params` whenever `path` is present.

## Key elements
- `routerLinkI18n(to)` (exported): takes a `RouteLocationRaw` and returns the same location with the current locale (from `getCurrentLocale()`) applied.
  - String: returns the locale-prefixed path string.
  - Object with a string `path`: returns a copy with `path` prefixed.
  - Otherwise (named form): returns a copy with `params: { locale, ...to.params }`, so an explicit `params.locale` on the input wins.
- `prefixLocalePath(path, locale)` (internal): adds a leading `/` if missing, then prepends `/${locale}` unless the first path segment is already in `supportedLanguages`.

## Relationships
- Imports `getCurrentLocale` and `supportedLanguages` from `src/i18n/index.ts`. They supply the current locale and the list of valid locale codes used to detect an existing prefix.
- Imports only the `RouteLocationRaw` type from `vue-router`.

## Notes
- A bare `/products` left unprefixed would match the `/:locale` route with `locale="products"`. That is why path forms must be prefixed.
- The file imports from `./index.ts` directly, and `index.ts` does not re-export `routerLinkI18n`. A barrel re-export would make the two files depend on each other. The bundler then can't put them in one chunk, and it warns about that and about execution order. Keep it that way.
- An already-prefixed path is left unchanged, even if its locale differs from the current one.
- Only the leading path segment is checked, so query strings or hashes inside a string `to` are not parsed separately.
