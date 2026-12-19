---
source: src/infrastructure/session.ts
source_sha256: 276237b4a0c5ddfff78a6b398a8c99353e2e24336659b18fb82c444b8ff9487a
context_sha256: 1485961b42290817aec7147b6b0d3cd46741b7f00cdbc3c73bd790628e5bb98e
generated_at: 2026-12-19T11:04:30.655687+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/session.ts

## Purpose
Pinia store for the viewer that gates the app. It holds a minimal projection of who is signed in and the two CASL abilities (tenant and platform) that every screen is gated on. It does not prove a session. A module declares that as its `session` credential, which is registered here. With no credential registered, the app is a guest everywhere.

## Key elements
- **`SessionCredential`** (interface): what a sign-in module declares as `AppModule.session`.
  - `authorize(headers)` puts the credential on outgoing request headers.
  - `hasSession()` reports whether a session is held.
  - `restore()` rehydrates the session and loads who it belongs to. The route guard calls it on every navigation, so it must be cheap.
  - `onUnauthorized(error, body)` handles a 401 (refresh and replay, end the session, or reject). It also handles a 403 that may mean the rules changed.
  - `noteActivity()` records that this tab made a request the server counts as the person acting.
  - `persistLocale?(locale)` is optional. It saves the visitor's language on their account.
- **`registerSessionCredential(credential?)`**: sets the single credential, held in a module-level `shallowRef`. It is called once at boot by the composition root, before the interceptors are installed. Specs register their own.
- **`sessionCredential()`**: returns the registered credential, if any.
- **`PackedAbilities`** (interface): the shape of an abilities answer, with packed `tenant` and `platform` rules, `grantableRoles` and `secondFactorRequired`.
- **`SessionViewer`** (interface): `{ id, email, role?, imageUrl?, thumbnailUrl?, verified? }`. It is deliberately smaller than the domain `User`, which lives in `src/modules/account`.
- **`useSessionStore`** (Pinia store, id `session`):
  - `viewer`: the signed-in visitor.
  - `hasSession`: computed from the registered credential, and `false` when none is registered.
  - `isAuth`: `hasSession && Boolean(viewer)`.
  - `expiredSignal`: bumped only when the session dies on its own, not on explicit sign-out.
  - `abilitiesSignal`: bumped when the credential lands new rules on a live session.
  - `tenantAbility` and `platformAbility`: `shallowRef` CASL `MongoAbility` instances, both empty at first.
  - The rest of the store (including `grantableRoles` handling) is not visible in the excerpt.
- **Re-exports**: the types `ActionOn`, `PermissionAction` and `PermissionSubject` from `@api/permission-vocabulary`.
- **`unpackAbilityRules`** (private): casts the loose `unknown[][]` packed rules to CASL's `PackRule` tuple and unpacks them with `unpackRules`.

## Relationships
- `docs/understand/security.md` is cited in the module doc as the place that explains what proves a session and how credentials work.
- `docs/understand/layers-decisions.md` and `docs/understand/modules-adding-and-deleting.md` are graph neighbors. The visible code does not reference them directly. They fit the file's role: infrastructure that may not import the kernel, and modules that declare a `session` credential.
- Interceptors and the step-up flow (infrastructure) consume `SessionCredential`. That is why the interface lives here and not in the kernel.

## Notes
- `isAuth` needs both a session and a viewer. A restored but not yet identified session is not treated as authenticated.
- The abilities have no authority. They decide only what to render, and the server re-evaluates every request. An empty ability is the least-privileged answer, so a slow or failed fetch greys things out and never opens them.
- The abilities are `shallowRef` because Vue's deep proxy cannot read CASL's frozen compiled rules array. Abilities are replaced wholesale, never mutated.
- `manage` is deliberately absent from `PermissionAction`. Asking for it always answers no.
- `viewer.role` is the one field that decides what is rendered, and route guards read it. The `customer` and `unverified` roles are computed by the server and never stored, so `role` is absent for a plain customer.
- `verified` is optional so other modules' test doubles don't have to set it. A missing value reads as unverified, which is the fail-safe direction.
- `expiredSignal` and `abilitiesSignal` are watched by `LayoutDefault.vue`, which shows a toast and redirects to login on expiry and re-checks the current page on new rules.
