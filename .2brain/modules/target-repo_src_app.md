---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/app/
files: 31
updated: 2026-12-19T12:37:47.359919+00:00
---

# src/app/

## Purpose

`src/app/` is the application shell: the parts of the frontend that belong to no domain module. It provides the page layout, navigation, routing and route guards, error handling, accessibility hooks, guided tours, branding and the Home page. Domain features come from enabled modules through the kernel registry, so the shell names no domain itself. Removing a module removes its routes and menu entries.

## Key parts

- **Layout and views** (`layouts/LayoutDefault.vue`, `views/Home.vue`, `views/Error.vue`)
  - `LayoutDefault.vue` is the one shell mounted for every `/:locale` route. It holds the skip link, health banner, navigation, hero, footer, dialog host, toasts and `<RouterView />`.
  - `Home.vue` is an empty shell that renders whatever modules contribute to the `home` slot.
  - `Error.vue` shows only known i18n-key messages. Anything else becomes a generic message.
- **Navigation** (`components/AppNavigation.vue` and the `AppNav*` components)
  - `AppNavigation.vue` merges the shell's own entries with module-contributed ones, filters them by route access, and renders the desktop bar, account and admin menus, pinned buttons and phone drawer.
  - The `AppNav*` components (`AppNavBarLink`, `AppNavIconButton`, `AppNavMenu`, `AppNavPinnedButton`) are the building blocks. They share the `AppNavItem` type (`app-nav-item.ts`) and the `use-focus-tooltip.ts` composable.
  - `AppLanguageSwitcher.vue` and `use-language-switch.ts` handle language choice in both the bar and the drawer.
- **Banners** (`AppHealthBanner.vue`, `AppAnalyticsConsentBanner.vue`)
  - The health banner warns when the API's liveness endpoint is unreachable. This is a degraded state, not an error page.
  - The consent banner covers the analytics choice. It shows only when Umami or Faro is configured.
- **Router** (`router/`)
  - `index.ts` builds the single router with all routes under `/:locale` and installs guards and error handling.
  - `navigation.ts` and `oauth-callback.ts` build sign-in, sign-up (with `?continue=`) and OAuth callback locations.
  - `announcer.ts` and `anchor.ts` support accessibility and fragment scrolling.
  - `stale-deploy.ts` reloads once when a lazy chunk fails after a new deploy.
- **Guards** (`guards/`)
  - `authentications.ts` defines the route-meta vocabulary, restores the session silently, and enforces access via `canAccess` from `src/kernel/route-access.ts`.
  - `locale-choice.ts` syncs the i18n locale with the `:locale` param. It loads dictionaries and redirects bad or wrongly cased tags.
- **Tours** (`tours/`)
  - `catalogue.ts` is pure data and logic for which tours exist and their steps.
  - `use-tour.ts` is the only code that touches driver.js, and it loads it lazily.
  - `AppTourHost.vue` triggers the welcome tour or a `?tour=<id>` replay.
- **Cross-cutting**
  - `forget-viewer-queries.ts` clears the shared query cache and ETags when the signed-in viewer changes, so one person's data isn't served to the next.
  - `vue-error-handler.ts` is the global Vue error handler. It logs, reports to Faro and shows a generic notification.
  - `utils/branding.ts` supplies the product name and logo from deployment config.
  - `utils/error-messages.ts` is the predicate that decides whether an error message can be shown as is.
- **Dev only** (`dev/`): `DevelopmentPanel.vue` and `core-functions.ts` show module-by-module feature info on Home in development builds only.

## How it connects

- **`src/kernel/`**: the registry supplies module routes, nav entries, home-slot components, tour steps and dev blocks. `canAccess` from `src/kernel/route-access.ts` is shared by the router guard, the nav and the History link. This module is only listed against `src/` in the dependency graph.
- **`src/modules/account/`**: sign-in and sign-up route names are plain strings, because the account module may be absent from a build. Callers must check `router.hasRoute` first. The guards also restore the session and read the signed-in viewer.
- **`src/infrastructure/`**: the health banner probes the API. The query cache, ETags and Faro reporting are also used here. The exact modules involved aren't visible in the evidence.
- **`src/` and the repository root**: `main.ts` wires in `vue-error-handler.ts`. Branding reads `VITE_APP_NAME` and `VITE_APP_LOGO` from deployment configuration. `docs/understand/tours.md` documents the tours.

## Where to start

- `router/index.ts`: shows how the router, the `/:locale` prefix, module routes and guards fit together.
- `layouts/LayoutDefault.vue`: shows what every page contains and where module content goes.

## Connected modules
```mermaid
flowchart LR
    m_src_app["src/app/"]
    m_src["src/<br/>22 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_app --- m_src
    m_src_app --- m_src_infrastructure
    m_src_app --- m_src_modules_account
    style m_src_app stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_src|src/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]]

## Files
- `src/app/components/AppAnalyticsConsentBanner.vue` — A guest analytics-consent banner pinned to the bottom edge of the viewport. It appears while the consent choice is `unknown`, or after the footer's "privacy choices" link reopens it, and only when Umami or Faro is configured. One answer covers all analytics types, so the text names usage statistics always, and crash reports and page speed when Faro is configured.
- `src/app/components/AppHealthBanner.vue` — A thin presentational banner that probes the API's liveness endpoint and shows a warning bar when the API is unreachable. It is deliberately "degraded", not "broken": the app still renders much without a backend (bundled dictionaries, cached pages), so this is not an error page.
- `src/app/components/AppLanguageSwitcher.vue` — App-bar language-switcher menu. It shows a button with the current locale code (e.g. "EN") that opens a dropdown of language choices. The switching logic and choice labels live in `use-language-switch.ts`, which the phone drawer also uses to list the same choices.
- `src/app/components/AppNavBarLink.vue` — One entry in the desktop navigation bar: a text link that shows a lucide icon followed by its full label, with an optional count badge over the icon. Because the visible text is the accessible name, it needs no `aria-label` or tooltip (unlike `AppNavIconButton`).
- `src/app/components/AppNavIconButton.vue` — An icon-only navigation button (or link) that still has an accessible name. The label is used both as the tooltip text and as `aria-label`, so sighted users who don't recognise the glyph and screen-reader or voice-control users get the same string (WCAG 2.5.3). It is designed so a parent can use it as a `v-menu` activator.
- `src/app/components/AppNavMenu.vue` — A generic dropdown-menu shell built around `AppNavIconButton`. It renders a list of `AppNavItem`s as an accessible `role="menu"` behind a single icon-button activator. It is used for both the account menu and the admin menu, so they share one keyboard and ARIA contract.
- `src/app/components/AppNavPinnedButton.vue` — Renders a `pinned` navigation entry in the app bar: an icon with an optional count badge, plus optional short live detail text (e.g. a cart total) that is hidden below the `sm` breakpoint. A single accessible name combines label, badge label and detail, so screen-reader users get the same information at every width.
- `src/app/components/AppNavigation.vue` — The app shell's navigation bar and phone drawer. It combines the shell's own nav entries with entries contributed by enabled modules through the kernel registry. It filters them by route access for the current visitor and renders them as the desktop bar, the account and admin menus, the `pinned` buttons beside the account menu, and the right-hand drawer. The shell names no domain itself, so removing a module also removes its menu entry.
- `src/app/components/app-nav-item.ts` — Defines the `AppNavItem` interface, the shape of one navigation entry already resolved for the current visitor (translated, locale-prefixed, counted). It lives in a plain `.ts` file rather than inside a `.vue` SFC because types exported from a `.vue` file can't always be resolved by TypeScript-ESLint's type-aware rules, which produced `no-unsafe-*` noise. Per its module doc, the shape is plain data with nothing SFC-specific, so it sits in a shared `.ts` file that components import.
- `src/app/components/use-focus-tooltip.ts` — A composable that manages the open state of a nav button's tooltip, driven by keyboard focus instead of `v-tooltip`'s built-in `open-on-focus`. It is shared by the icon button and the pinned button, which differ in what they show but not in how their tooltip behaves.
- `src/app/components/use-language-switch.ts` — A Vue composable that backs the app's language selection. It supplies the list of languages, the active locale, each choice's label, and a `switchLanguage` action. Both the language menu in the bar and the language entries in the phone drawer use it.
- `src/app/dev/DevelopmentPanel.vue` — The development panel shown on the Home page. It lists what the app does module by module, where each feature can be opened, and which local services are running around it. `Home.vue` loads it. Each module declares its own `devBlocks`, and only in development, so a production build contains neither this file nor its data. The panel only reads the registry, the router and the session the app already holds.
- `src/app/dev/core-functions.ts` — Supplies the "kernel and infrastructure" block of data for the development panel. The panel draws one block per enabled module, each declared in that module's `devBlocks`, plus this block last. It covers functionality that belongs to no module and is identical on every tier. The text is English on purpose, since the panel carries no locale key.
- `src/app/forget-viewer-queries.ts` — Prevents one person's cached data from being served to the next person. Toolkit query keys carry no viewer and `staleTime` is an hour, so without this a list one person read would be served to the next with no request. When the signed-in viewer leaves or is replaced, this module empties the shared TanStack query cache and the held `ETag`s, then re-reads the pages still on screen.
- `src/app/guards/authentications.ts` — Route access control for the router. It defines the route-meta vocabulary (`access`, `can`, `title`, and others) and two global-guard functions. One restores the session silently. The other enforces a route's declared access and permission requirements. The actual decision comes from `canAccess` in `src/kernel/route-access.ts`, which the router guard, the nav and the History link all share, so reachability and visibility stay consistent.
- `src/app/guards/locale-choice.ts` — Router guard that keeps the active i18n locale in sync with the `:locale` route param. On first use of a locale it loads the bundled dictionary plus any remote overrides. It redirects when the param is missing, unsupported, or a supported tag in the wrong casing (`/pt-br/` goes to `/pt-BR/`). Caches that hold server text are keyed on the active locale (`dependsOn` in the store), so a switch here needs no cleanup of its own.
- `src/app/layouts/LayoutDefault.vue` — The single page shell the router mounts once for every route under `/:locale`. It renders the skip link, health banner, navigation, page hero, footer, dialog host, toast stack and loading indicators, with `<RouterView />` in the middle for the matched page. It preloads nothing domain-specific. Because it mounts only once, the focus handoff on navigation lives in the `afterEach` hook in `src/app/router/index.ts`, not in an `onMounted` here.
- `src/app/router/anchor.ts` — Provides a helper that waits for the element named by a link's `#fragment` to appear in the DOM. Lazy components (e.g. a slot's item, or a chunk loaded on first visit) render after the route does, so the router's scroll-to-fragment would otherwise find nothing.
- `src/app/router/announcer.ts` — Holds small router-owned state used for accessibility after navigation. It exposes the last page title for a visually-hidden live region (so screen-reader users hear page changes, WCAG 4.1.3) and a one-shot flag for moving focus to the main landmark after a real page change. It is a module-level state holder rather than a store, because only the router writes this state and only one consumer renders it.
- `src/app/router/index.ts` — Builds and configures the app's single Vue Router instance. All routes live under a `/:locale` prefix. Domain routes come from enabled modules through the kernel registry, so this file names no domain. It also installs the navigation guards and error handling (guard and error-handler details are partly beyond what is visible here).
- `src/app/router/navigation.ts` — Defines the sign-in and sign-up route names, plus helpers that build router locations for them. A location can carry a `?continue=<path>` query so the user returns to where they were headed after authenticating. The route names are plain strings. The account module that declares those routes may be absent from a given build, so callers must check `router.hasRoute` first.
- `src/app/router/oauth-callback.ts` — Builds the localised router location for the backend's locale-less `/oauth/callback` redirect. Because `NODE_FRONTEND_URL` names only an origin, the backend returns the visitor's language as a `?locale=` query parameter. This file turns that into an `OAuthCallback` route location with a proper `locale` param.
- `src/app/router/stale-deploy.ts` — Recovers from a stale deployed build. If a tab is still open after a newer deploy replaced its asset manifest, its next lazily-imported route chunk 404s, and Vite reports that as a `vite:preloadError` event. The fix is to reload the page once. The reload happens only once per session, so a build that is actually broken still reaches the error page and doesn't reload forever.
- `src/app/tours/AppTourHost.vue` — A render-nothing Vue component (it outputs only a hidden `<span>`) that decides when a guided tour opens. It handles two triggers: the welcome tour on a browser's first sign-in, and a `?tour=<id>` query parameter that replays any tour on any route. The "?" button and the account menu request a tour by setting that same parameter.
- `src/app/tours/catalogue.ts` — The guided-tour catalogue. It defines which tours exist, their versions, and the steps the shell itself owns (the app bar). Module-provided steps are merged with the shell's, and steps that cannot be shown are dropped. All functions are pure. DOM and driver.js interaction is handled elsewhere (see also `docs/understand/tours.md`).
- `src/app/tours/use-tour.ts` — This file is the only place that touches driver.js. `startTour(id)` builds a tour's steps and drops any whose anchors aren't on screen. It translates the steps, shows them, and records the tour as seen. Finishing, skipping and pressing Esc all count as seen. driver.js and its CSS load on first use through dynamic `import()`, so they stay out of the boot bundle.
- `src/app/utils/branding.ts` — Centralizes the two values a derived project changes to look like its own: the product name and the logo. Both come from deployment configuration (`VITE_APP_NAME`, `VITE_APP_LOGO`) and can be overridden in a running container, so rebranding requires no source edits.
- `src/app/utils/error-messages.ts` — Decides which error-page messages may be shown as themselves and which must be replaced with one generic key. A router error's message can be free-form text (a stale chunk's URL, a caught `Error.message`). Showing it verbatim would leak implementation details into the page, the URL and Umami's pageview. This file gives a single predicate for that decision.
- `src/app/views/Error.vue` — Generic error page view. It shows the status and message the router redirected with, and offers a button back to the Home route. The message is only displayed when it is a known i18n key. Anything else is replaced by a generic "something went wrong" message.
- `src/app/views/Home.vue` — The Home page view. It is an empty shell that renders whatever components modules contribute to the `home` slot. With no contributions, the page shows only the layout hero (`home-page.page-title`). In development builds it also renders a development panel.
- `src/app/vue-error-handler.ts` — Implements Vue's `app.config.errorHandler`, the last resort for errors thrown by a component's render, setup or watcher that nothing downstream catches. It logs the error, reports it to Faro, and shows the visitor a generic error notification, so the user doesn't get a blank page with only a developer-facing stack trace. Per the file's doc comment, it is wired in from `main.ts`.

---
[[target-repo_INDEX|← target-repo index]]
