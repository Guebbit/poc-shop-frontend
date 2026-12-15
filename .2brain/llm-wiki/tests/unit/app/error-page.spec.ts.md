---
source: tests/unit/app/error-page.spec.ts
generated_at: 2026-12-14T14:36:38.770634+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/error-page.spec.ts

## Purpose
Unit tests for the shell's catch-all error page view (`Error.vue`, imported as `@/app/views/Error.vue`). They verify that the page shows the `status` and `message` it receives from the router, translates `message` only when it looks like one of the app's own i18n keys (`error-page.*` or `navigation.*`), and falls back to a generic message otherwise. They also check that the page links back Home under the current locale.

## Key elements
- `routes`: two routes. `/:locale/error` (`ErrorPage`, `props: true`) and `/:locale` (`Home`, a stub `<div>home</div>`). An eslint-disable comment covers the unresolved `.vue` SFC type.
- `router`: a `createRouter` instance over `createMemoryHistory()` and `routes`.
- `mountError(query)`: pushes to `ErrorPage` with `locale: 'en'` and the given query. It then mounts `ErrorPage` with `status` and `message` props taken from the query. Plugins are `vuetify`, `i18n` and `router`.
- `beforeEach`: calls `loadLocale('en')`.
- Test cases in `describe('Error page')`:
  - The root element has `id="error-page"`.
  - The `h1` contains the status (`404`).
  - `error-page.not-found` renders "Page not found".
  - Free-form text such as `Network Error: fetch failed` renders "Unexpected error" rather than the raw text.
  - A missing message renders "Unexpected error".
  - The `a` element has `href="/en"`.

## Relationships
- Imports `i18n` and `loadLocale` from `@/i18n`, and `vuetify` from `@/ui/vuetify`.
- The neighbor `tests/support/unit/orval-fixture-schema.ts` is not used by anything visible in this file.

## Notes
- The header comment says `LayoutDefault` is mounted as the route's layout, not by this view, so the tests do not stub it. The id test checks that the view carries its own id on its root rather than through `LayoutDefault`'s `$attrs`.
- The header comment says `router.onError` already folds free-form text into the generic key before pushing to this page. The fold tested here is the view's own second line of defence.
- The shared `router` is created once at module level and reused across tests.
- Tests return promises rather than using `async`/`await`.
