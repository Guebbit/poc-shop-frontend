---
source: src/app/components/AppNavigation.vue
source_sha256: ecd460876dfcc71c0b7f48cbb8303ed960d00b04ed0d9e7348d3106ff2d9112a
context_sha256: 4b54d3b41878808c0f5f41ff7c2cf70292aea2634cbc361ecb83ce9dd4972b51
generated_at: 2026-12-14T09:50:49.983852+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/AppNavigation.vue

## Purpose
The app shell's navigation component. It merges the shell's own nav entries with entries contributed by enabled modules through the kernel registry. It filters them by what the current visitor may access, then renders the result as the desktop bar, the account and admin menus, the `pinned` buttons beside the account menu, and the right-hand phone drawer. The shell does not know which domains exist, so removing a module also removes its menu entry.

## Key elements
- **`shellNavEntries`**: the shell's own `AppNavigationEntry` list. Only `Home` (order 10) is visible in the provided content.
- **`navSections`**: built once by `groupNavigation([...shellNavEntries, ...collectModuleNavigation(enabledModules)])`. Entries are grouped into the `main`, `account` and `admin` sections.
- **`badgeCounts` / `badgeDetails`**: `Map`s from entry name to the ref returned by the entry's `badge()` / `detail()` accessor. They are materialised once so accessors that start watchers or fetches are not re-armed on every recompute.
- **`visibleSections`**: a computed that keeps only entries where `canAccess(router.resolve({ name }).meta, { isAuth, can })` passes. It maps each kept entry to an `AppNavItem` with:
  - `title`: from `t(label, plural ?? 1)`.
  - `to`: from `routerLinkI18n`.
  - `group`: translated when set.
  - `badge` and `detail`: a zero or empty value becomes `undefined`.
- **`pinnedItems` / `menuItems`**: pinned entries from the account and admin sections become their own buttons. The two menus list the remaining unpinned entries.
- **`accountBadge`**: the first badge found among the unpinned account entries, shown on the account menu activator.
- **`hasSignIn` / `hasSignUp`**: computed from `router.hasRoute(SIGN_IN_ROUTE_NAME)` and `router.hasRoute(SIGN_UP_ROUTE_NAME)`. A build without the account module shows no auth buttons.
- **`logout`**: pushes the `Logout` route, or `Home` if no `Logout` route exists.
- **`showWelcomeTour`**: pushes the current query plus `tour=WELCOME_TOUR_ID`. `toursEnabled` (from `readToursEnabled()`) gates the menu entry.
- **`drawer` / `hamburger` / `DRAWER_ID`**: phone drawer state. A watcher on `drawer` moves focus to the first focusable element in `#app-drawer` when it opens, and back to the hamburger when it closes (WCAG 2.4.3).
- **`toggleTheme`**: flips the Vuetify theme between light and dark, persists the choice with `writeThemePreference`, and logs a failed theme change.
- **`appBarSlot`**: `useSlot('app-bar')`, the components modules contribute to the bar (the notifications bell).
- **Language switching**: `useLanguageSwitch()` supplies the language choices for the phone drawer. `AppLanguageSwitcher` is also imported.
- **Child components**: `AppNavMenu`, `AppNavBarLink` and `AppNavPinnedButton`.

## Relationships
- **`src/kernel/registry.ts`**: provides `collectModuleNavigation`, `groupNavigation`, `NAVIGATION_SECTIONS` and the types `AppNavigationEntry` and `AppNavigationSection`. This is how the component learns about module-contributed entries without naming any domain.
- **`src/infrastructure/utils/logger.ts`**: imported as the `logger` namespace. It is used only in `toggleTheme`, where a failed theme change is reported with `'theme change failed'`.

## Notes
- Entries carry no visibility flag. Visibility is derived from each entry's resolved route `meta`, so the menu matches what the router would allow.
- A section with no visible entries comes back empty, and the chrome that would show it does not render.
- `order` is shared between shell and module entries, spaced by tens, so the two sources can interleave.
- `badge` and `detail` accessors run once at setup, not inside the computed.
- `router.resolve({ name })` and `router.push` with a route name throw inside vue-router if the name does not exist. This is why the component guards with `hasRoute` for sign-in, sign-up and logout.
- `showWelcomeTour` deliberately drops the returned promise (`void`). Failed navigations are reported through `router.onError`.
- Zero badges and empty details are deliberately turned into `undefined` with `||` rather than `??`. This avoids showing a `0` chip.
