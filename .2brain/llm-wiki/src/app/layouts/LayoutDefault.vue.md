---
source: src/app/layouts/LayoutDefault.vue
source_sha256: 4d2966a99f6b1b63e26866f8ce234d6e6e561eb1489f76a0f25c5e9709ff9065
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T10:59:38.008704+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/layouts/LayoutDefault.vue

## Purpose
The single page shell the router mounts once for every route under `/:locale`. It renders the skip link, health banner, navigation, page hero, footer, dialog host, toast stack and loading indicators, with `<RouterView />` in the middle for the matched page. It preloads nothing domain-specific. Because it mounts only once, the focus handoff on navigation lives in the `afterEach` hook in `src/app/router/index.ts`, not in an `onMounted` here.

## Key elements
- **Route meta readers**: `heroTitle` is `t(route.meta.title)`, or `''` if there is no title. `customHero` reads `meta.customHero` and `centered` reads `meta.centered`. A view declares these on its route because a layout has no slot or prop a view could fill.
- **`CENTERED_CLASSES`**: Tailwind classes for a centered content column. They use `min-h-[60dvh]` so the mobile URL bar doesn't push content off-screen.
- **`skipToContent`**: focuses the `MAIN_CONTENT` element by hand, because a bare hash `href` doesn't move focus.
- **Vuetify locale sync**: a `watch(locale, …, { immediate: true })` sets Vuetify's current locale to the app locale, or `'en'` if Vuetify has no messages for it. It also fills Vuetify's `rtl` map from `localeDirections`.
- **`legalLinks`**: built from `STATIC_PAGES`. Each page goes through `linkIfRouted` and `routerLinkI18n`, and pages whose module isn't shipped are dropped. The footer uses these links.
- **Loading state**:
  - `MAIN_LOADING_KEYS = ['core']` drives the full-page overlay via `useCoreStore().isLoading`.
  - `SIDE_LOADING_KEYS` comes from `collectModuleLoadingKeys(enabledModules)`.
  - `isSideLoading` is `useIsLoading` on the shared `queryClient`.
  - `showSideLoading` is true only when the key list is non-empty, a domain store is loading and the main overlay is off.
- **Analytics consent**: `analyticsConsentEnabled` and `useAnalyticsConsentStore()` let the footer offer "Privacy choices" through `reopen()`. `AppAnalyticsConsentBanner` is also imported.
- **Slots**: `useSlot('app-banners')` renders above the hero, `'app-dialogs'` beside the dialog host, and `'app-footer'` under the footer links.
- **Toasts**: `messages` and `hideMessage` come from the notifications store. `normalizeAlertType` maps unknown types to `'info'` for `v-alert`.
- **Toast reserve**: a `ResizeObserver` on `toastRegion` writes `toastHeight`. A watcher sets or removes the `--toast-reserve` CSS variable on `<html>` as `calc(<height>px + 2rem)`. This keeps the fixed toast stack from covering the footer (WCAG 2.4.11).
- **Session expiry**: a watch on `expiredSignal` from `useSessionStore` adds a `session-expired.message` toast. It then calls `router.replace` on the current path, query and hash with `force: true`, so the route guard runs again. `abilitiesSignal` is also destructured from the same store.

## Relationships
The graph lists no neighbors, so these come from the imports:
- **Child components**: `AppNavigation`, `AppHealthBanner`, `AppAnalyticsConsentBanner`, `DialogHost`, `AppTourHost` and `PageHeader`.
- **Router**: uses `useRoute`/`useRouter` from `vue-router`.
- **Infrastructure**: `session`, `query-client`, `analytics-consent`, `static-pages`, and `use-reset-on-viewer-change`.
- **Kernel and modules**: `@/kernel/slots`, `@/kernel/route-link`, `@/kernel/registry` and `@/modules` (`enabledModules`). Modules fill the slots and declare `loadingKeys`.
- **External packages**: `@guebbit/vue-toolkit` (core and notifications stores, `useIsLoading`), Vuetify's `useLocale`, vue-i18n, and Pinia.

## Notes
- Don't put per-navigation logic in `onMounted` here, since the layout mounts once. Use the router's `afterEach` instead.
- `core` is never set loading by default. A module that needs a full-screen block must call `setLoading('core', …)` itself.
- A module that declares no `loadingKeys` gets no corner indicator, because `useIsLoading` reads an empty prefix list as "every resource".
- `localeDirections` is filled only after the locale manifest is fetched, so a right-to-left language reads as `ltr` until then.
