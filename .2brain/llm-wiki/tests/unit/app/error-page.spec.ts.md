---
source: tests/unit/app/error-page.spec.ts
generated_at: 2026-12-19T12:14:20.591467+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/error-page.spec.ts

## Purpose
Vitest unit spec for `Error.vue` (`src/app/views/Error.vue`), the shell's catch-all error page. It checks that the page shows the `status` and `message` handed over by the router. It also checks that `message` is translated only when it looks like one of this app's own i18n keys (`error-page.*` or `navigation.*`), and that any other text is folded into the generic message. Finally, it checks that the page links back Home under the current locale.

## Key elements
- `routes`: two routes. `/:locale/error` is named `ErrorPage`, uses `ErrorPage` as its component, and has `props: true`. `/:locale` is named `Home` and renders a stub `<div>home</div>`.
- `router`: a `createRouter` instance over `createMemoryHistory()` and `routes`.
- `mountError(query)`: pushes `ErrorPage` with `locale: 'en'` and the given query. It then mounts `ErrorPage` with `status` and `message` props taken from the query. The plugins are `vuetify`, `i18n` and `router`.
- `beforeEach`: runs `loadLocale('en')`.
- Test cases:
  - The root element has `id="error-page"`.
  - The `h1` contains the status (`404`).
  - `message: 'error-page.not-found'` renders "Page not found".
  - Free-form text such as `Network Error: fetch failed` renders "Unexpected error" and is not shown verbatim.
  - A missing message also renders "Unexpected error".
  - The `a` element has `href` `/en`.

## Relationships
- Imports `ErrorPage` from `@/app/views/Error.vue`, `i18n` and `loadLocale` from `@/i18n`, and `vuetify` from `@/ui/vuetify`. None of these is in the listed graph neighbors.
- The graph lists `tests/support/unit/orval-fixture-schema.ts` as a neighbor. This file shows no import of it, so it has no visible interaction here.

## Notes
- The header comment says the `LayoutDefault` layout is mounted by the route, not by this view. The spec therefore stubs no layout, and the `id` is asserted on the view's own root rather than coming through `LayoutDefault`'s `$attrs`.
- The comment also says `router.onError` already does the same fold into the generic message before pushing here. The view's own fold is a second layer of defence.
- An `eslint-disable` for `no-unsafe-assignment` on the `ErrorPage` route works around TypeScript-ESLint failing to resolve the `.vue` SFC type.
- The tests return promises rather than using `async`/`await`.
