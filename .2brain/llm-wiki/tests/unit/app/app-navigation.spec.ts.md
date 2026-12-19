---
source: tests/unit/app/app-navigation.spec.ts
source_sha256: 9db3703568a07ece2b85bb5fd3406cb2ef6bd942c78a22ddbdd2f7ab0b8a5450
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
<<<<<<< HEAD
generated_at: 2026-12-14T14:35:42.124583+00:00
=======
generated_at: 2026-12-19T06:32:52.443937+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/app-navigation.spec.ts

## Purpose
<<<<<<< HEAD
Unit spec for `AppNavigation.vue`. It pins the property that a menu entry is shown exactly when the router would let the visitor enter the route it points at. The nav reads `meta.access` (and `meta.can`) off the resolved route instead of carrying its own visibility flags, so these tests catch anyone who reintroduces a flag. It also checks ordering and which section (bar, account menu, admin menu) each entry lands in.

## Key elements
- **Mocked `@/modules`**: three invented domains (`staff-domain`, `public-domain`, `member-domain`) cover the three visibility classes and the three sections (bar, `account`, `admin`). `order` values are deliberately out of declaration order, so the sort is really exercised.
  - Entries include a grouped pair (`group` heading), a `pinned` entry with a `badge` and `detail`, and a `badge` entry.
- **Mutable test state** (refs the mocks read):
  - `held` holds `"action subject"` rule strings.
  - `session` is the mocked store with `isAuth`, `viewer` and `can`.
  - `registeredRoutes` controls which of `Login` and `Signup` exist.
  - `currentRoute`, `routeAccess`, `routePermission`, `memberCount`, `pinnedCount` and `pinnedDetail` complete the set.
- **Spies**: `pushSpy`, `replaceSpy` and `persistLocalePreference`, shared across calls so click tests can inspect what the component invoked.
- **`vue-i18n` mock**: `t` echoes the key, or `key:count` when a count is passed. `te` always returns true.
- **`vue-router` mock**: provides `RouterLink`, `useRoute`, and `useRouter` with `push`, `replace`, `resolve` (returns `meta.access` and `meta.can` from the tables) and `hasRoute`.
- **`@/infrastructure/session.ts` mock**: supplies `useSessionStore` and a `sessionCredential` whose `persistLocale` calls the spy.
- **`@/infrastructure/locale-overrides.ts` mock**: keeps the real exports but overrides `isDraftLanguage` using the hoisted `drafts` set.
- **`mountNav(contributions)`**:
  - Mounts `AppNavigation` with Pinia and Vuetify, provides `SLOTS_KEY`, and attaches to `document.body` so focus works.
  - Stubs `VAppBar`, `VNavigationDrawer`, `VMenu` and `VTooltip` so their content is always rendered.
  - Returns `{ wrapper, text }`.
- **`isHidden(wrapper, label)`**: asserts that no control with the label is in the app bar's DOM at all.
- **`Glyph`** (hoisted): an `aria-hidden` SVG stub standing in for lucide icons.

## Relationships
The dependency graph lists no neighbors for this file. It is a standalone spec that works through module mocks and the stubs in `mountNav` rather than through any linked file.

## Notes
- The header comment `requires-module: notes` is a marker at the top of the file; its meaning isn't shown here.
- Modules are invented on purpose, so a platform spec doesn't name real domains such as `products`, `cart` or `admin`. Deleting a domain should not break this test (see `docs/understand/modules.md`, "Deleting a domain").
- The header says that checking every real module's entry against a declared route is a separate, registry-driven invariant. This spec deliberately does not cover it.
- Auth links are `v-if`-ed rather than `v-show`-hidden, since a hidden-but-present button stays in the tab order. "Hidden" therefore means absent from the DOM.
- `Login` and `Signup` are addressed by name, so the shell checks `router.hasRoute` first. Setting `registeredRoutes` to `[]` simulates a build with no account module.
- `replaceSpy` is reset in `beforeEach`. A language switch re-enters the current route via `replace`.
=======
Unit spec for the `AppNavigation` component (`src/app/components/AppNavigation.vue`). It pins the property that a nav entry is shown exactly when the router would let the visitor enter the route it points at. The nav reads `meta.access` (and `meta.can`) off the resolved route instead of keeping its own visibility flags, and these cases would catch a reintroduced flag. It also checks ordering by `order` and which section (bar, account menu, admin menu) each entry lands in.

## Key elements
- **Mocked `@/modules`**: three invented domains stand in for the real registry.
  - `staff-domain` has admin-section entries (`StaffThing`, a `GroupedFirst`/`GroupedSecond` pair sharing a group heading, `OthersThing`) and a public `LateThing` with a late `order`.
  - `public-domain` has the public `PublicThing`.
  - `member-domain` has the account-section `MemberThing` (with a badge) and `PinnedThing`. `PinnedThing` is `pinned: true`, so it sits on the bar and carries a badge and detail text.
  - `order` values are deliberately out of declaration order, so the sort is really exercised.
- **Reactive test state**:
  - `held`: the `"action subject"` rules the mocked session's `can` answers with.
  - `session`: mocked store with `isAuth`, `viewer` and `can`.
  - `registeredRoutes`: drives `router.hasRoute` for `Login` and `Signup`.
  - `currentRoute`: what `useRoute()` reports.
  - `routeAccess` and `routePermission`: per-route `meta.access` and `meta.can`.
  - `memberCount`, `pinnedCount` and `pinnedDetail`: live badge and detail values.
- **Mocks**:
  - `vue-i18n`: `t` echoes the key, or `key:count` when given a count. `te` always returns true.
  - `vue-router`: `RouterLink`, `useRoute`, and `useRouter` with `push` (`pushSpy`), `replace` (`replaceSpy`), `resolve` and `hasRoute`.
  - `src/infrastructure/session.ts`: `useSessionStore` and a `sessionCredential` whose `persistLocale` calls `persistLocalePreference`.
  - `src/infrastructure/locale-overrides.ts`: `isDraftLanguage` reads the `drafts` set; the rest of the module is real.
  - `Glyph`: a hoisted stub icon rendered as an `aria-hidden` svg.
- **`mountNav(contributions?)`**: mounts `AppNavigation` with Pinia, Vuetify and the `SLOTS_KEY` provide. It attaches to `document.body` so focus works, and returns `{ wrapper, text }`.
  - It stubs `VAppBar`, `VNavigationDrawer`, `VMenu` and `VTooltip` so their lazy or teleported content always renders.
- **`isHidden(wrapper, label)`**: asserts a control is absent from the DOM (the auth links use `v-if`, not `v-show`, so they stay out of the tab order).

## Relationships
No graph neighbors are listed, so this spec has no tracked dependency-graph links. Its imports show it relies on `supportedLanguages` from `@/i18n`, `SLOTS_KEY` and `Slots` from `@/kernel/slots`, the Vuetify instance from `@/ui/vuetify`, and the `RouteAccess` and `RoutePermission` types from `@/app/guards/authentications`.

## Notes
- The file is tagged `// requires-module: notes`.
- The mocked modules are invented on purpose. Naming real domains (`products`, `cart`, `admin`) in a platform spec would put back the coupling the module manifest removed, so deleting a domain would break unrelated tests (see `docs/understand/modules.md`, "Deleting a domain").
- `vi.mock` is hoisted above the file body, so values the mock factories read eagerly (`Glyph`, `drafts`) are created with `vi.hoisted`.
- `replaceSpy` records the re-entry of the current route under the new locale on a language switch. The comment says it "answers in `beforeEach`", since a reset empties it.
- `deleteCookie` is imported from `@guebbit/js-toolkit`.
>>>>>>> core
