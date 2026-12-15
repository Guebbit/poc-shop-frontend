---
source: src/infrastructure/session.ts
source_sha256: 276237b4a0c5ddfff78a6b398a8c99353e2e24336659b18fb82c444b8ff9487a
context_sha256: cf2d97cab00955e8f7d9fe4cb3162d244c554fd4858bebf09dc63061c5fa10dd
generated_at: 2026-12-14T10:01:39.063540+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/session.ts

## Purpose
Pinia store for the viewer that gates the app. It holds a minimal projection of who is signed in, plus the two CASL abilities (tenant and platform) that every screen is gated on. It also defines the `SessionCredential` contract a sign-in-owning module declares to the shell. What actually proves a session (token, cookie, refresh, idle, sign-out) lives in that module, not here. With no credential registered, the app is a guest everywhere.

## Key elements
- **`SessionCredential`** (interface): what a module declares as `AppModule.session`. It has `authorize(headers)`, `hasSession()`, `restore()`, `onUnauthorized(error, body)`, `noteActivity()` and an optional `persistLocale(locale)`. It is declared here rather than in the kernel because interceptors and step-up are infrastructure and may not import the kernel.
- **`registerSessionCredential(credential?)`**: sets the single credential in a module-level `shallowRef`. The composition root calls it once at boot, before the interceptors are installed. Specs register their own.
- **`sessionCredential()`**: returns the registered credential, or `undefined`.
- **`PackedAbilities`** (interface): the structural shape of an abilities answer. It carries `tenant` and `platform` packed rules, `grantableRoles` and `secondFactorRequired`.
- **`SessionViewer`** (interface): the minimal viewer projection. It has `id`, `email`, optional `role`, `imageUrl`, `thumbnailUrl` and `verified`.
- **`ActionOn`, `PermissionAction`, `PermissionSubject`**: types from `@api/permission-vocabulary`. `PermissionAction` and `PermissionSubject` are re-exported.
- **`useSessionStore`** (Pinia store, id `session`):
  - `viewer`: a ref holding the `SessionViewer`.
  - `hasSession`: computed from the registered credential's `hasSession()`. It is `false` when there is no credential.
  - `isAuth`: `hasSession && Boolean(viewer)`.
  - `expiredSignal`: bumped only when the session dies on its own, never on explicit sign-out. Per its doc comment, a layout component turns it into a toast and a redirect to login.
  - `abilitiesSignal`: bumped when the credential lands new rules on a live session. Per its doc comment, a layout component uses it to re-check the page on screen.
  - `tenantAbility` and `platformAbility`: `shallowRef`s of CASL `MongoAbility`, both starting empty.
- Internal `unpackAbilityRules` unpacks CASL packed rules with a single named cast.

The store continues beyond what this page covers: the visible part ends at the tenant-roles/grantable-roles state.

## Relationships
- **`src/infrastructure/http/interceptors.ts`**: the request interceptor calls the registered credential's `authorize` for every request. Interceptors are installed after registration.
- **`src/app/guards/authentications.ts`**: the route guard calls `restore()` on every navigation and reads `role` and `isAuth`.
- **`src/app/forget-viewer-queries.ts`** and **`src/infrastructure/utils/use-reset-on-viewer-change.ts`**: these neighbors are listed in the graph. Their exact interaction is not visible in this part of the file.
- **Docs**: `docs/understand/security.md` describes how a session is proven. `docs/understand/state-and-routing.md` and `docs/understand/layers-decisions.md` cover the surrounding state and layering decisions.

## Notes
- `isAuth` deliberately requires both a session and a viewer. A restored but not-yet-identified session must not read as authenticated.
- The abilities only decide what is rendered. The server re-evaluates every request. An empty ability, before the fetch lands or after it fails, is the least-privileged answer.
- The abilities are `shallowRef`s because CASL's frozen rule arrays throw when read through Vue's deep proxy. Each ability is replaced wholesale rather than mutated.
- `manage` is intentionally absent from `PermissionAction`, so asking for it always answers no.
- `SessionViewer.verified` is optional so that test doubles need not set it. A missing value is read as unverified, which is the fail-safe direction.
- `SessionViewer` is not the domain `User`. That lives in `src/modules/account`.
