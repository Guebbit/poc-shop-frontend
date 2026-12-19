---
source: src/app/components/AppNavigation.vue
generated_at: 2026-12-19T10:58:16.895576+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/AppNavigation.vue

## Purpose
The app shell's navigation bar and phone drawer. It combines the shell's own nav entries with entries contributed by enabled modules through the kernel registry. It filters them by route access for the current visitor and renders them as the desktop bar, the account and admin menus, the `pinned` buttons beside the account menu, and the right-hand drawer. The shell names no domain itself, so removing a module also removes its menu entry.

## Key elements
- `shellNavEntries`: the shell's only own entry is `Home` (order 10).
- `navSections`: `groupNavigation([...shellNavEntries, ...collectModuleNavigation(enabledModules)])`, grouped into the `main`, `account` and `admin` sections.
- `badgeCounts` / `badgeDetails`: maps built once from each entry's optional `badge()` / `detail()` accessors. They are created once so accessors that start watchers or fetches are not re-armed on every recompute.
- `visibleSections`: a computed that keeps only entries where `canAccess(router.resolve({ name }).meta, { isAuth, can })` passes. It maps them to `AppNavItem`s with a translated `title` (using `plural ?? 1`), a translated `group`, a localized `to` from `routerLinkI18n`, `icon`, `pinned`, and `badge`/`detail`. A zero badge or empty detail is treated as absent.
- `pinnedItems` / `menuItems`: pinned entries from the account and admin sections become standalone buttons. The two menus list only the unpinned remainder.
- `accountBadge`: the first badge among the unpinned account entries, shown on the closed account menu.
- `hasSignIn` / `hasSignUp`: `router.hasRoute(...)` checks, so a build without the account module shows no auth buttons.
- `logout`: pushes the `Logout` route, or `Home` if that route does not exist.
- `showWelcomeTour`: adds `?tour=WELCOME_TOUR_ID` to the current query. `toursEnabled` is read once from runtime config and gates the menu entry.
- `drawer`, `hamburger`, `DRAWER_ID`: drawer state, a ref to the hamburger button, and the element id used for `aria-controls`. A watcher moves focus to the first focusable element in the drawer when it opens, and back to the hamburger when it closes. It runs on `nextTick` (WCAG 2.4.3).
- `toggleTheme`: switches Vuetify's theme between light and dark, then persists the choice with `writeThemePreference`. If the theme change promise rejects, the error is logged through the logger.
- `appBarSlot`: `useSlot('app-bar')` renders module-contributed components in the bar, such as the notifications bell.
- `logoSource`: from `brandLogoSource(baseUrl)`.
- `useLanguageSwitch()`: supplies the language choices for the phone drawer.

## Relationships
- `src/infrastructure/utils/logger.ts`: imported as `* as logger`. It is used only in `toggleTheme`, which calls `logger.error('theme change failed', error)` when the theme change fails.
- It also uses `@/kernel/registry`, `@/kernel/route-access`, `@/kernel/slots` and `@/modules` (`enabledModules`). Other imports include `useSessionStore` and `theme-preference` from infrastructure, plus `AppNavMenu`, `AppNavBarLink`, `AppNavPinnedButton` and `AppLanguageSwitcher` as child components.

## Notes
- There is deliberately no visibility flag on entries. Visibility comes from the resolved route's `meta.access`, so the menu matches what the router would allow. A section with no visible entries comes back empty, and the chrome for it (such as the staff menu) is not rendered.
- `order` is shared between shell and module entries and is spaced by tens so the two can interleave.
- Route names such as `Logout` and the sign-in and sign-up routes are plain strings that nothing type-checks. That is why the code checks `router.hasRoute` first, since an unresolvable name throws in vue-router.
- The `badge` line has an eslint-disable for `prefer-nullish-coalescing`. `||` is intentional, because `??` would keep a `0` chip.
