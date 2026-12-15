---
source: src/main.ts
source_sha256: dd4aef62c9258042f2348f55b4542250aa981d7da2d0bb9b73ad37cd9d38b39c
context_sha256: 11179e1e9fc0f9c99b8bfaffb710e918badd3b57ee7f1037753cf1c58d04b26e
generated_at: 2026-12-14T10:07:22.187360+00:00
model: claude-code:claude-sonnet-5-5
---

# src/main.ts

## Purpose
The composition root and entry point of the Vue app. It wires infrastructure (pinia, router, i18n, vuetify, vue-query) to the data contributed by the enabled modules (locale dictionaries, response schemas, session credential, audit/event targets, slots). It then boots the app as a single promise chain so no step can race the next. The response-schema contract loads lazily after mount instead of joining that chain.

## Key elements
- **Module-scope wiring** (runs on import, before `bootstrapApp`):
  - `registerLocaleContributors`, `onLocaleLoadError` and `registerLocaleOverrides` hand module-owned locale data down to the i18n runtime.
  - `registerSessionCredential` declares how a session is proved.
  - `installHttpInterceptors()` is called before any request.
  - `registerAuditTargets`, `registerAuditFlags` and `registerEventTargets` register audit and event routing data.
  - All of the data comes from `collectModule*` functions in `src/kernel/registry.ts`, applied to `enabledModules`.
- **`HAS_PSEUDO_LOCALE`**: build-time constant, true for dev or when `VITE_I18N_PSEUDO === 'true'`. In production builds it folds to `false`, so the dynamic import of `src/i18n/pseudo.ts` is dropped from the bundle.
- **`registerPseudoLocale()`**: registers the `en-XA` locale from the bundled English dictionary plus backend overrides. It resolves immediately without the pseudo-locale and never rejects (errors are logged).
- **`bootstrapApp()`**: the boot chain.
  1. Creates and activates pinia with `setActivePinia`, before the app exists.
  2. Registers the pseudo-locale, then runs `mergeRemoteLocales()`.
  3. Creates the app (`App`, pinia, router, i18n, vuetify, `VueQueryPlugin` with `queryClient`).
  4. Sets `app.config.errorHandler = handleUncaughtVueError`.
  5. Provides `SLOTS_KEY` with `collectModuleSlots(enabledModules)`.
  6. Mounts on `#app`.
  7. If `shouldValidateResponses()`, lazily calls `loadResponseSchemas(...)` without awaiting it. Failures are logged.
  8. Calls `runModuleSetups(enabledModules)`, fire-and-forget.
  9. Calls `forgetQueriesOnViewerChange(router)`.
  10. Watches `useSessionStore().isAuth` and re-runs `mergeRemoteLocales()` on each change.
  - The page then goes on to initialise observability (Grafana Faro, Umami), gated on analytics consent. The rest of the chain, including the readiness signal, is not visible in the excerpt.
- Global CSS imports: Roboto font weights 400/500/700, then `@/styles/main.css`.

## Relationships
- `src/App.vue`: the root component passed to `createApp`.
- `src/infrastructure/http/install.ts`: `installHttpInterceptors()` is called at module scope. It is wired here because the interceptors read the session store, so the http tier cannot register them itself without a cycle.
- `src/infrastructure/utils/logger.ts`: `logger` reports locale-load, pseudo-locale and schema-load failures.
- `src/modules.ts`: supplies `enabledModules`, which every `collectModule*` call and `runModuleSetups` consume.
- `docs/reference/src-app.md` and `docs/reference/tests.md`: reference docs that cover this area.
- `tests/unit/app/development-panel.spec.ts`: a unit test related to this entry point.

## Notes
- **Tier rule.** `infrastructure` is the bottom tier and cannot import `@/modules`. The composition root passes module data down instead.
- **Module-scope placement.** The locale and session wiring sits at module scope, not inside `bootstrapApp`. The boot-time `/locales` fetch and the router's locale guard on the first navigation would otherwise run before it is installed.
- **Pinia ordering.** Pinia is activated before the app is created so the request interceptor can read the session store during the boot fetch. Without it the failure is silent: it is caught and misreported as "the API offered no languages".
- **Mount block.** `createApp` through `mount` is one synchronous block, so the page is never half-built.
- **Locale ordering.** The pseudo-locale and the remote locale merge both finish before mount. Mounting starts the first navigation, and the locale guard reads `supportedLanguages` there.
- **Offline behaviour.** `mergeRemoteLocales` never rejects. With the API unreachable, the bundled `src/locales/` languages stand on their own.
- **Schema lazy-loading.** `@api/schemas` is about 350 KB. Until it loads, responses for the routes that depend on it go unvalidated, because validation fails open for unmapped routes.
- **Query cache reset.** `forgetQueriesOnViewerChange` is registered before the session watch so it runs first.
