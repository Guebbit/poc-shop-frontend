---
source: src/modules/site/views/PrivacyPage.vue
source_sha256: 433cf31e5977ab3b37a19182bbceaebaf35d9f19136241b84396aca58cb86e92
context_sha256: 1d411552e09637fe98e8255ee8c1f9e1fbeed5f089f176ab244098c5f03f59a1
generated_at: 2026-12-14T12:48:51.148710+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/views/PrivacyPage.vue

## Purpose
The privacy-policy page of the site module. It is a dedicated component rather than a shared paragraph renderer, because real policy copy needs its own structure (headings, lists, data-category tables). The repository ships no legal wording, so the page shows a red "LEGAL TEXT MISSING" placeholder that the operator must replace before going live. Below the placeholder it shows content generated from code.

## Key elements
- **Named script block**: a plain `<script>` that exports `{ name: 'PrivacyPage' }`. It gives the SFC a stable name for devtools and `<KeepAlive>`, because `<script setup>` cannot declare one.
- **`<script setup>`**: only imports child components. It has no state or logic.
- **Template**: a `#static-page-privacy` wrapper around a `v-card` with the classes `narrow-column max-w-4xl p-8`. The card holds these items in order:
  1. `LegalPlaceholder` (`page="privacy"`), with `PrivacyChecklist` in its slot.
  2. `OperatorIdentityBlock`.
  3. `BrowserStorageTable`.
  4. `StaticPageLinks` (`current="privacy"`).

## Relationships
- `src/modules/site/components/PrivacyChecklist.vue`: rendered inside the `LegalPlaceholder` slot. It lists what each part of the app still needs written in the policy.
- `src/modules/site/components/OperatorIdentityBlock.vue`: shows the operator's identity as the controller (GDPR Art. 13(1)(a)).
- `src/modules/site/components/BrowserStorageTable.vue`: the cookies and storage table. It is generated from code, so it stays when the placeholder is replaced.
- `src/modules/site/tests/privacy-page.spec.ts`: the spec for this page.

## Notes
- When the operator adds the real policy text, they replace the placeholder section. The identity block and storage table are meant to remain.
- `LegalPlaceholder` and `StaticPageLinks` are shared UI molecules imported from `@/ui/molecules/`. They supply the placeholder box and the links to other static pages.
