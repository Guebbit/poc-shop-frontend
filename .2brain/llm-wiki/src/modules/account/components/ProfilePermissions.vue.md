---
source: src/modules/account/components/ProfilePermissions.vue
source_sha256: 14d33f7c1bc67a876813fa93a447f9dc70d8588c7a36fbe2fe9f46a27ff10fc3
context_sha256: 4e8a7aa43c80df74cd60850d56ab972e95eca1f77b47bde8f5face1b0a59a261
generated_at: 2026-12-19T11:08:54.116055+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfilePermissions.vue

## Purpose
A read-only card for the profile page that lists what the current account may do, one line per subject, based on the rules the server published to the session. It grants nothing; the server re-checks every write. It also shows a warning when a staff role still needs an authenticator app (second factor).

## Key elements
- **Named script block**: a plain `<script>` that exports `name: 'ProfilePermissions'`. This gives devtools and `<KeepAlive>` a stable name, because `<script setup>` can't declare one.
- **`i18n`**: the `useI18n()` instance. `t` translates text, and `te` checks whether a translation key exists.
- **`session`**: `useSessionStore()`. It supplies `tenantAbility.rules`, `platformAbility.rules` and `secondFactorRequired`.
- **`groups`** (computed): builds two groups, `tenant` and `platform`, each from `permissionsOf(...rules)`. Groups with no lines are dropped.
- **`subjectLabel(subject)`**: returns `permission-subject.<Subject>` when that key exists. Otherwise it returns the raw subject, so subjects this build doesn't know about still show.
- **`actionsText(line)`**: joins the line's actions as translated `permission-action.<action>` words, separated by `, `. Own-only actions are wrapped with `profile-permissions.action-own-only`.
- **Template**:
  - A `v-card` (`data-test="profile-permissions"`) renders only if there is at least one group or `secondFactorRequired` is set.
  - It contains a title, an intro, and an optional second-factor warning (`data-test="permissions-second-factor"`).
  - Each group is a `<section>` (`data-test="permissions-<id>"`) with a heading `profile-permissions.group-<id>`.
  - Each subject is a `DefinitionRow` (`data-test="permission-row"`, `data-subject`) whose label is `subjectLabel(line.subject)` and whose body is `actionsText(line)`.

## Relationships
- **`src/modules/account/domain/permission-list.ts`**: provides `permissionsOf` and the `PermissionLine` type. These turn raw ability rules into per-subject lines of `{ action, ownOnly }`.
- **`src/modules/account/views/Profile.vue`**: the neighbor in the graph. It is the likely host of this card, but the file doesn't show that.
- **`src/modules/account/tests/profile-permissions.spec.ts`**: the spec for this component. The `data-test` attributes look intended as its selectors.

## Notes
- Subject names follow the same convention as `figure.<key>` on the admin overview. The owning module supplies `permission-subject.<Subject>`, and the raw name is the fallback.
- Action labels use `permission-action.<action>` with no fallback check. A missing key would show whatever vue-i18n returns for it.
