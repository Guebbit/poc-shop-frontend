<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'TermsChecklist'
};
</script>

<script setup lang="ts">
/**
 * @module
 * What stands on the shop's Terms page until the operator writes the real text: a warning that the
 * terms of sale are missing, and a headings-only checklist of what they must cover. It carries no
 * legal wording on purpose — a demo that can become any shop must not ship words a shop could
 * mistake for its own. The operator replaces this component in the view before going live; legal
 * text never goes through the runtime dictionary, so it ships with its `NODE_TERMS_VERSION`.
 */
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { staticPageParagraphs } from '@/infrastructure/static-pages.ts';

/**
 * Translation helpers: `t` for the notice and the checklist title, `tm`/`rt` for the heading list.
 */
// eslint-disable-next-line @typescript-eslint/unbound-method -- vue-i18n's documented destructuring; the composer binds these itself
const { t, tm, rt } = useI18n();

/**
 * The sections the real text must cover, one heading each.
 */
const sections = computed(() =>
    staticPageParagraphs(tm, rt, 'static-pages.terms.placeholder.sections')
);
</script>

<template>
    <div data-test="legal-placeholder">
        <v-alert type="warning" variant="tonal" class="mb-4">
            {{ t('static-pages.terms.placeholder.notice') }}
        </v-alert>

        <p class="mb-2 font-bold">{{ t('static-pages.terms.placeholder.checklist-title') }}</p>
        <ul class="mb-6 list-disc pl-6">
            <li v-for="(section, index) in sections" :key="'s-' + index">{{ section }}</li>
        </ul>
    </div>
</template>
