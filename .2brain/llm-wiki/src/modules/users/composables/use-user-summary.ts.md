---
source: src/modules/users/composables/use-user-summary.ts
<<<<<<< HEAD
generated_at: 2026-12-14T13:05:30.449929+00:00
=======
source_sha256: 9865565b58ed1ce2191a5233734a78e7e10cbe3edebf480295188d7c3991fca2
context_sha256: 6fc97ba1ac8a8a620e09a8216740fbfa8c15af37c6944c70b62cdeee395b0950
generated_at: 2026-12-19T06:22:43.404170+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/composables/use-user-summary.ts

## Purpose
<<<<<<< HEAD
Provides the four read-only labels that both user pages (`UserTarget.vue` and `UserEdit.vue`) show about the routed user: hero heading, hero subheading, role chip and status chip. Each page keeps its own store read; only the wording logic lives here, so it is defined once.

## Key elements
- `useUserSummary(user, id, fallbackTitleKey)`: composable that returns four computed refs.
  - `user`: `Ref<User | undefined>`, the loaded user (`undefined` while loading).
  - `id`: getter for the route id. It is a getter so a destructured prop stays reactive.
  - `fallbackTitleKey`: translation key of the page's own title.
- `heroTitle`: the username, else the route id, else the translated fallback title.
- `heroDescription`: the user's email through `formatText`, which gives the empty-value glyph when unknown.
- `userRole`: the user's role through `formatText`, shown untranslated.
- `userStatus`: `formatFlag` of `user.active`, using `generic.enabled` and `generic.disabled` translations. It gives the empty-value glyph while unknown.

## Relationships
- Used by `src/modules/users/views/UserEdit.vue` and `src/modules/users/views/UserTarget.vue`, which pass in their loaded user, route id and own title key.
- `src/modules/users/index.ts` is a graph neighbor of this file. The file itself shows no interaction with it.

## Notes
- The role is deliberately not translated. Roles are data a deployment may extend, and only the rules define what each role may do.
- The composable does not fetch anything. It only derives labels from the `user` ref it is given.
- External dependencies: `useI18n` from `vue-i18n`, `formatFlag` and `formatText` from `@/infrastructure/utils/formatters.ts`, and the `User` type from `@types`.
=======
Provides the four read-only labels shown about the routed user on both user pages: hero heading, hero subheading, role chip and status chip. It consists only of `computed`s over an already-loaded user, so each page keeps its own store read and the wording is defined once.

## Key elements
- `useUserSummary(user, id, fallbackTitleKey)`: the composable's only export.
  - `user`: `Ref<User | undefined>`, which is `undefined` while the user loads.
  - `id`: a getter for the route id. It is a getter so that a destructured prop stays reactive.
  - `fallbackTitleKey`: the translation key of the page's own title.
  - Returns `{ heroTitle, heroDescription, userRole, userStatus }`.
- `heroTitle`: the username, else the route id, else the translated fallback title.
- `heroDescription`: the email, passed through `formatText`. It shows the empty-value glyph when the email is unknown.
- `userRole`: the role's own name via `formatText`, with no translation.
- `userStatus`: `formatFlag` of `user.active`, using `generic.enabled` and `generic.disabled` translations. It shows the empty-value glyph while `active` is unknown.

## Relationships
- Consumed by `UserTarget.vue` and `UserEdit.vue`. Their shared wording lives here, and each page supplies its own user ref, route id and fallback title key.
- `src/modules/users/index.ts` is a graph neighbor. The file content shows no direct interaction with it.

## Notes
- The role is deliberately not translated. Roles are data a deployment may add to, and only the rules define what each one may do.
- The composable does not fetch or store anything. Callers must pass in the loaded user.
>>>>>>> core
