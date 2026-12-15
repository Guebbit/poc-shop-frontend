---
source: src/app/layouts/LayoutDefault.vue
source_sha256: 4d2966a99f6b1b63e26866f8ce234d6e6e561eb1489f76a0f25c5e9709ff9065
context_sha256: 059aebf2d5371d08cd16ec9d74720498d8f3171b5facdd2e235ec3375f4584f1
generated_at: 2026-12-14T09:52:45.926827+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/layouts/LayoutDefault.vue

## Purpose
The single page shell the router mounts once for every route under `/:locale`. It renders the skip link, health banner, navigation, page hero, footer, dialog host, toast stack and loading indicators, with `<RouterView />` in the middle for the matched page. Because it is mounted once rather than per view, the per-navigation focus handoff lives in `src/app/router/index.ts`'s `afterEach`, not in `onMounted` here.

## Key elements
- **Route meta readers**: `heroTitle` (translated `route.meta.title`), `customHero` (`meta.customHero`) and `centered` (`meta.centered`) let a view steer the layout without slots or props. `CENTERED_CLASSES` is the Tailwind class string applied to centered routes (uses `dvh` so the mobile URL bar doesn't push content off-screen).
- **`skipToContent`**: moves focus to the `MAIN_CONTENT` element by hand, since a bare `href` hash navigation through the router would not move focus.
- **Vuetify locale sync**: a `watch` on the i18n `locale` (immediate) sets Vuetify's current locale, falling back to `en` when Vuetify has no messages for it. It also fills Vuetify's `rtl` map from `localeDirections`.
- **`legalLinks`**: built from `STATIC_PAGES`, using `linkIfRouted` and `staticPageRouteName`, then `routerLinkI18n`. Pages whose module isn't shipped in the build are omitted. These feed footer links.
- **Loading state**:
  - `MAIN_LOADING_KEYS = ['core']` drives the full-page overlay (`isMainLoading`, via `useCoreStore().isLoading`).
  - `SIDE_LOADING_KEYS` comes from `collectModuleLoadingKeys(enabledModules)` and drives the corner indicator. `isSideLoading` uses `useIsLoading(..., queryClient)`.
  - `showSideLoading` is only true when keys exist, a resource is loading, and the main overlay is not showing.
- **Analytics consent**: `analyticsConsentEnabled` (from `isAnalyticsConsentEnabled()`) and `analyticsConsent` (the store whose `reopen()` the footer "Privacy choices" link calls).
- **Module slots**: `useSlot` is used for `app-banners` (above the hero), `app-dialogs` (beside the dialog host) and `app-footer` (under the footer links).
- **Toasts**: `messages` and `hideMessage` come from `useNotificationsStore`, rendered as `v-alert`s. `normalizeAlertType` coerces unknown types to `'info'`.
- **Toast reserve**: a `ResizeObserver` on `toastRegion` updates `toastHeight`. A watcher sets or removes the `--toast-reserve` CSS variable on `<html>` (height + 2rem), so scroll-padding and the footer leave room for the fixed toast stack (WCAG 2.4.11). The observer is disconnected in `onBeforeUnmount`.
- **Session expiry**: a watch on `expiredSignal` from `useSessionStore` adds a "session-expired" notification, then calls `router.replace` to the current route with `force: true`. This re-runs the route guard. `abilitiesSignal` is also destructured from the session store; its watcher falls past the visible part of the file.

## Relationships
- **`src/ui/organisms/DialogHost.vue`**: imported and rendered by this layout as the confirmation dialog host. Module-contributed dialogs (`app-dialogs` slot) render beside it.
- Also imports `AppNavigation`, `AppHealthBanner`, `AppAnalyticsConsentBanner`, `AppTourHost` and `PageHeader`. It reads the session, notifications and core stores, the shared `queryClient` and the module registry (`enabledModules`).

## Notes
- The `core` loading key is not set by any module by default. A module that needs to block the whole screen must call `setLoading('core', …)` itself. App bootstrap is covered earlier by the static splash in `index.html`.
- `useIsLoading` treats an empty prefix list as "every resource", hence the `SIDE_LOADING_KEYS.length > 0` guard.
- `expiredSignal` bumps only when a session dies on its own (a refresh the server definitively refused), never on explicit logout.
- `localeDirections` only has entries after the locale manifest is fetched, so an RTL language is treated as `ltr` until then.
