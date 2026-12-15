---
source: src/modules/account/components/ProfilePermissions.vue
generated_at: 2026-12-14T10:11:01.143619+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfilePermissions.vue

## Purpose

A read-only card for the profile page that lists what the current account may do, one line per subject, based on the rule sets the server published to the session. It grants nothing (the server re-checks every write). It also shows a warning when a staff role is still waiting for an authenticator app (second factor).

## Key elements

- **Named script block**: a plain `<script>` exporting `name: 'ProfilePermissions'`, giving the SFC a stable name for devtools and `<KeepAlive>`, since `<script setup>` cannot declare one.
- **`i18n`, `t`**: from `useI18n()`. `te` is used to tell a worded subject from an unworded one.
- **`session`**: `useSessionStore()`, the source of `tenantAbility.rules`, `platformAbility.rules` and `secondFactorRequired`.
- **`groups`** (computed): two groups, `tenant` and `platform`. Each holds `permissionsOf(<ability>.rules)`, and groups with no lines are filtered out.
- **`subjectLabel(subject)`**: returns `permission-subject.<Subject>` if that i18n key exists, otherwise the raw subject name.
- **`actionsText(line)`**: joins a line's actions as translated `permission-action.<action>` words, separated by `, `. Actions flagged `ownOnly` are wrapped with `profile-permissions.action-own-only`.
- **Template**: a `v-card` (`data-test="profile-permissions"`) with a title, an intro and an optional second-factor warning (`data-test="permissions-second-factor"`). It then renders one `<section>` per group (`data-test="permissions-<id>"`). Each section holds a `<dl>` of `DefinitionRow`s (`data-test="permission-row"`, `data-subject`), one per subject.

## Relationships

- **`src/modules/account/domain/permission-list.ts`**: provides `permissionsOf` (rules to lines) and the `PermissionLine` type used by `actionsText`.
- **`src/modules/account/views/Profile.vue`**: the neighbor view in the dependency graph. Judging by the card's role, it is the page that shows this component.
- **`src/modules/account/tests/profile-permissions.spec.ts`**: the spec for this component. The `data-test` attributes are probably what it queries.

The component also imports `useSessionStore` from `@/infrastructure/session.ts` and `DefinitionRow` from `@/ui/molecules/DefinitionRow.vue`. The session store supplies both rule sets and the second-factor flag. `DefinitionRow` renders each subject/actions pair.

## Notes

- The card renders only if at least one group is non-empty or `secondFactorRequired` is true. Otherwise nothing is rendered.
- Subject names come from the module that owns the subject (`permission-subject.<Subject>`), the same way `figure.<key>` works on the admin overview. Unknown subjects fall back to the raw name instead of disappearing.
- `permission-action.<action>` keys are looked up directly with no `te` fallback, so an action without a translation will show the missing-key behavior of vue-i18n.
