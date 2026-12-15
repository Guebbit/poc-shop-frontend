---
source: src/modules/account/components/ProfileAbout.vue
source_sha256: a4f9c3b880999f558156abdc5f0fa571c0864ecfd98690da8436fbdbb7b41e13
context_sha256: 91ed47afb1c64a7ea16223ae6036a6c1ccbdeb97ea655ee63e903da771c11f46
generated_at: 2026-12-14T10:09:21.349585+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfileAbout.vue

## Purpose
A read-only "About" card on the account profile page. It shows what the account is: its role, creation and verification dates, the accepted Terms (version and date), and the statistics (analytics) consent answer. It reads the profile that the page has already loaded and renders nothing when there is no profile.

## Key elements
- **Named script block**: a plain `<script>` exporting `{ name: 'ProfileAbout' }`. `<script setup>` cannot declare a component name, so this gives devtools and `<KeepAlive>` a stable one.
- **`profile`**: taken with `storeToRefs(useAccountProfileStore())`. It is the only data source.
- **`analyticsConsentText`** (computed):
  - Returns `undefined` when `analyticsConsent` is `undefined`, which hides the row.
  - Otherwise it returns a localized yes or no answer.
  - When `analyticsConsentAt` is set, it returns the answer plus the formatted date (`profile-about.consent-dated`). The date also moves on a refusal, so it is the date of the answer.
- **Template**: a `v-card` (`data-test="profile-about"`, shown only with `v-if="profile"`) holding a `<dl>` of `DefinitionRow` entries:
  - **Role**: `profile.role`, falling back to the `profile-about.role-customer` label. Marked `data-test="profile-about-role"`.
  - **Created**: `formatDateTime(createdAt)`. Marked `data-test="profile-about-created"`.
  - **Verified**: `formatDateTime(verifiedAt)`, or the `not-verified` label.
  - **Terms**: shown only when both `termsAcceptedAt` and `termsVersion` exist.
  - **Analytics**: shown only when `analyticsConsentText` is truthy.

## Relationships
- `src/modules/account/stores/profile.ts`: supplies `useAccountProfileStore` and its `profile` state. This component does not load or mutate the profile.
- `src/modules/account/views/Profile.vue`: the page that loads the profile. This card presumably renders inside it and relies on the store being filled.
- `src/modules/account/tests/profile-about.spec.ts`: the component's spec. The `data-test` attributes are the likely hooks it uses.

## Notes
- The Verified row is always shown, but the Terms and Analytics rows are conditional.
- Several labels, such as `consent-yes`, `consent-no` and `role-customer`, come from i18n keys (prefixed `profile-about.`). Missing keys will show up as raw key strings.
