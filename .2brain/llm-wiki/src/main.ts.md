---
source: src/main.ts
source_sha256: dd4aef62c9258042f2348f55b4542250aa981d7da2d0bb9b73ad37cd9d38b39c
context_sha256: abc445289b57cfabcdce4dfc186f11544b8efb163efbe282364c6a4f3e572bea
generated_at: 2026-12-19T11:07:15.577619+00:00
model: claude-code:claude-sonnet-5-5
---

# src/main.ts

## Purpose
Entry point and composition root of the app. It wires infrastructure (pinia, router, i18n, vuetify, vue-query) to the data contributed by enabled modules (locale dictionaries, response schemas, session credential, audit flags/targets, slots). It then boots the app as a single promise chain so no step races the next. The wiring exists here because `infrastructure` is the bottom tier and may not import `@/modules`, so the composition root hands the data down.

## Key elements
- **Module-scope wiring** (runs on import, before bootstrap):
  - `registerLocaleContributors`, `onLocaleLoadError` and `registerLocaleOverrides` set up locale loading.
  - `registerSessionCredential` declares how a session is proved.
  - `installHttpInterceptors()` installs the axios interceptors (auth, etag, download, step-up).
  - `registerAuditTargets`, `registerAuditFlags` and `registerEventTargets` register audit and event wiring.
  - All of it uses `collectModule*(enabledModules)` from `src/kernel/registry.ts`.
- **`HAS_PSEUDO_LOCALE`**: build-time constant, true for dev or `VITE_I18N_PSEUDO=true`. In production it folds to `false`, so the dynamic import of `pseudo-localization` is dropped from the bundle.
- **`registerPseudoLocale()`**: registers the `en-XA` locale, built from the bundled English dictionary plus backend overrides. It resolves immediately when the pseudo-locale is absent and never rejects, because a failure is logged via `logger.error`.
- **`bootstrapApp()`**: the boot chain, in this order:
  1. Create and activate pinia with `setActivePinia`.
  2. Register the pseudo-locale.
  3. Run `mergeRemoteLocales()`.
  4. Create the app and install pinia, router, i18n, vuetify and `VueQueryPlugin` (with `queryClient`).
  5. Set `app.config.errorHandler = handleUncaughtVueError`.
  6. Provide `SLOTS_KEY` with the collected module slots.
  7. Mount on `#app`.
  8. Lazily load response schemas.
  9. Run `runModuleSetups`.
  10. Call `forgetQueriesOnViewerChange(router)`.
  11. Add a watch on `useSessionStore().isAuth` that re-runs `mergeRemoteLocales()`.
  12. Start observability (Faro and Umami, gated on analytics consent). This is the visible start of the next stage; the file's later code is not shown here.
- **Global CSS imports**: Roboto font weights 400, 500 and 700, then `@/styles/main.css`.

## Relationships
- **`src/App.vue`**: the root component passed to `createApp(App)`.
- **`src/infrastructure/utils/logger.ts`**: supplies `logger`, used for warnings and errors (locale load failure, pseudo-locale failure, schema load failure).
- **`tests/unit/app/development-panel.spec.ts`**: a test file related to this entry in the dependency graph. Its exact interaction isn't visible from this file.
- Other imports: `@/i18n`, `@/infrastructure/*` (locale-overrides, session, query-client, analytics-consent, http), `@/app/*` (router, vue-error-handler, forget-viewer-queries) and `@/kernel/*`.

## Notes
- **Pinia ordering**: pinia is activated before the first fetch because the request interceptor reads the session store. Without it, the boot fetch fails with a "no active Pinia" error. That error would be reported as "the API offered no languages", which looks like an unreachable backend.
- **Synchronous block**: `createApp` through `mount` is deliberately one synchronous block, so the page is never observable half-built.
- **Locale merge before mount**: mounting starts the first navigation, and the router's locale guard reads `supportedLanguages`. A language missing from that list would be redirected away.
- **Offline behavior**: `mergeRemoteLocales` never rejects. With the API unreachable, the bundled languages stand on their own.
- **Module-scope registration**: it sits outside `bootstrapApp` because the first navigation and the `/locales` fetch would otherwise run before the wiring is installed.
- **Lazy schemas**: `@api/schemas` (about 350 KB) is loaded after mount, only when `shouldValidateResponses()` is true. It is deliberately not awaited and not part of the boot chain.
  - Until it resolves, `validateResponseAgainstContract` fails open, so early calls go unvalidated.
- **CSS order**: `main.css` must be imported first among global styles, because it declares the `@layer` order (Vuetify, then Tailwind utilities).
- **Watch ordering**: `forgetQueriesOnViewerChange` is registered before the `isAuth` watch so it runs first.
