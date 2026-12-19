---
source: tests/unit/app/app-navigation.spec.ts
source_sha256: 9db3703568a07ece2b85bb5fd3406cb2ef6bd942c78a22ddbdd2f7ab0b8a5450
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:13:58.483937+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/app-navigation.spec.ts

## Purpose
Unit spec for the `AppNavigation` component. It pins the property that a menu entry is shown exactly when the router would let the visitor enter the route it points at. The nav reads `meta.access` (and `meta.can`) from the resolved route and has no visibility flags of its own, so these cases would catch anyone who reintroduced one. It also checks ordering, and which section (bar, account menu, admin menu) each entry lands in.

## Key elements
- **Mocked `@/modules`**: three invented domains stand in for the real registry.
  - `staff-domain` has admin-section entries, including two sharing a `group` heading and one ungrouped neighbour. Its `LateThing` is a public entry in the main bar with a high `order`.
  - `public-domain` has a public entry.
  - `member-domain` has an account-section entry with a badge, plus a `pinned` entry with a badge and `detail` text.
  - `order` values are deliberately out of declaration order, so the sort is really exercised.
- **Mutable test state** (refs the mocks read):
  - `held`: the `"action subject"` rules that the mocked `can` answers with.
  - `session`: the mocked store (`isAuth`, `viewer`, `can`).
  - `registeredRoutes`: the routes `router.hasRoute` reports. It defaults to `Login` and `Signup`.
  - `currentRoute`: the current route.
  - `routeAccess` and `routePermission`: the per-route `meta.access` and `meta.can`.
  - `memberCount`, `pinnedCount` and `pinnedDetail`: the live values behind badges and detail text.
  - `drafts`: the languages treated as drafts.
- **Other mocks**:
  - `vue-i18n`: `t` echoes the key, or `key:count` when given a plural count. `te` always returns true.
  - `vue-router`: a stub `RouterLink`, `useRoute`, and a `useRouter` exposing `push`, `replace`, `resolve` and `hasRoute`. `pushSpy` and `replaceSpy` are shared across calls.
  - The session infrastructure module: `useSessionStore` and a `sessionCredential` whose `persistLocale` records into `persistLocalePreference`.
  - The locale-overrides infrastructure module: the real module with `isDraftLanguage` overridden.
- **`mountNav(contributions)`**: mounts `AppNavigation` with Pinia, Vuetify and the `SLOTS_KEY` provider. It stubs `VAppBar`, `VNavigationDrawer`, `VMenu` and `VTooltip` so overlay content is always rendered. It attaches to `document.body` so focus works, and returns `{ wrapper, text }`.
- **`isHidden(wrapper, label)`**: true when no control carrying `label` is in the app bar. Hidden means absent from the DOM, not `v-show`-hidden.
- `Glyph`: a hoisted stub icon that renders as `aria-hidden`.

## Relationships
This file has no dependency-graph neighbors. It is a standalone spec that imports and mocks its collaborators directly (for example `supportedLanguages` from `@/i18n`, `SLOTS_KEY` from `@/kernel/slots`, the Vuetify instance from `@/ui/vuetify`, and `deleteCookie` from `@guebbit/js-toolkit`).

## Notes
- The file starts with a `// requires-module: notes` marker.
- Mocking the registry keeps platform specs from naming real domains such as `products`, `cart` or `admin`. Deleting a domain therefore doesn't break this test (see `docs/understand/modules.md`, "Deleting a domain").
- `vi.mock` is hoisted above the file body, so values the mock factories read eagerly (`Glyph`, `drafts`) are created with `vi.hoisted`.
- `replaceSpy` is meant to be set up in `beforeEach`, because a reset empties it.
- Auth links are `v-if`-ed, not `v-show`-hidden. A hidden-but-present button would still be in the tab order, which is an accessibility defect.
- Setting `registeredRoutes` so it lacks `Login` and `Signup` simulates a build with no account module.
