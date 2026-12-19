---
source: src/modules/users/composables/use-user-summary.ts
generated_at: 2026-12-19T11:53:00.042737+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/composables/use-user-summary.ts

## Purpose
Provides the four read-only labels shown on both user pages (`UserTarget.vue` and `UserEdit.vue`) about the routed user: hero heading, hero subheading, role chip and status chip. It exists so the wording lives in one place, while each page keeps its own store read and passes the loaded user in.

## Key elements
- `useUserSummary(user, id, fallbackTitleKey)`: the only export. It is a composable that takes:
  - `user`: a `Ref<User | undefined>`, which is `undefined` while loading.
  - `id`: a getter for the route id. A getter is used so a destructured prop stays reactive.
  - `fallbackTitleKey`: the translation key of the page's own title.
- It returns four `computed` values:
  - `heroTitle`: the username, else the route id, else the translated fallback title.
  - `heroDescription`: the user's email through `formatText`, which gives the empty-value glyph when unknown.
  - `userRole`: the role name through `formatText`. It is not translated.
  - `userStatus`: `formatFlag` of `user.active`, using the translated `generic.enabled` and `generic.disabled` labels. It gives the empty-value glyph while unknown.

## Relationships
- Used by `src/modules/users/views/UserEdit.vue` and `src/modules/users/views/UserTarget.vue`. Each view supplies its own user ref, the route id and its own title key.
- `src/modules/users/index.ts` is a graph neighbor of this file. The file content does not show how the two interact.

## Notes
- The composable does no store access or fetching. It only derives labels from the user ref it is given.
- Roles are deliberately shown untranslated. A deployment may add roles, and only the rules say what each role may do.
- Because `heroTitle` falls back to `id()` while the user loads, the heading shows the route id before the username arrives.
- External imports are `useI18n` from `vue-i18n`, the `User` type from `@types`, and `formatFlag` and `formatText` from `@/infrastructure/utils/formatters.ts`.
