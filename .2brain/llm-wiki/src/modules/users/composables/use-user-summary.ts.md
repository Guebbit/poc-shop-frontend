---
source: src/modules/users/composables/use-user-summary.ts
generated_at: 2026-12-14T13:05:30.449929+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/composables/use-user-summary.ts

## Purpose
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
